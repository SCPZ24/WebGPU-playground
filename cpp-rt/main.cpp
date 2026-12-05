#include "entity/color.hpp"
#include "entity/ray.hpp"
#include "entity/vec3.hpp"

#include "entity/geometry/sphere.hpp"

#include "hittable_list.hpp"
#include "camera.hpp"
#include "utils.hpp"

#include <iostream>
#include <memory>
#include <utility>
#include <vector>

#include "entity/material/lambertian.hpp"
#include "entity/material/metal.hpp"
#include "entity/material/fuzzy_metal.hpp"
#include "entity/material/dielectric.hpp"


int main() {

    // Image & Camera Parameters
    // 如果想快速预览构图，可临时把 image_width 改为 480、samples_per_pixel 改为 32；
    // 如果想冲刺壁纸级超清画质，可把 image_width 调到 1280、samples_per_pixel 调到 256～500。
    double aspect_ratio      = 16.0 / 9.0;
    int    image_width       = 960;
    int    samples_per_pixel = 128;
    int    max_depth         = 50;

    double vfov          = 20.0;
    point3 lookfrom      = point3(13.0, 2.2, 3.2);
    point3 lookat        = point3(0.0, 0.55, 0.0);
    vec3   vup           = vec3(0, 1, 0);
    double defocus_angle = 0.6;
    double focus_dist    = 10.8;


    // World
    hittable_list world;

    // 地面：微冷灰哑光材质，衬托彩色小球与玻璃折射
    auto material_ground = std::make_shared<lambertian>(color(0.45, 0.47, 0.50));
    world.add(std::make_shared<sphere>(point3(0.0, -1000.0, 0.0), 1000.0, material_ground));

    // 记录已放置的球体（水平投影或三维球心距离检测），避免小球互相穿模
    std::vector<std::pair<point3, double>> placed_spheres;
    auto register_sphere = [&](const point3& c, double r) {
        placed_spheres.emplace_back(c, r);
    };
    auto has_overlap = [&](const point3& c, double r) {
        for (const auto& [other_c, other_r] : placed_spheres) {
            if ((c - other_c).length() < r + other_r + 0.04) {
                return true;
            }
        }
        return false;
    };

    // 1. 四座主视觉雕塑球（涵盖漫反射、实心水晶、镜面金属、双层空心玻璃泡）
    auto hero_matte  = std::make_shared<lambertian>(color(0.72, 0.22, 0.16));
    auto hero_glass  = std::make_shared<dielectric>(1.50);
    auto hero_mirror = std::make_shared<metal>(color(0.86, 0.80, 0.72));
    auto hero_bubble = std::make_shared<dielectric>(1.00 / 1.50);

    world.add(std::make_shared<sphere>(point3(-4.0, 1.0, 0.0), 1.0, hero_matte));
    register_sphere(point3(-4.0, 1.0, 0.0), 1.0);

    world.add(std::make_shared<sphere>(point3(0.0, 1.0, 0.0), 1.0, hero_glass));
    register_sphere(point3(0.0, 1.0, 0.0), 1.0);

    world.add(std::make_shared<sphere>(point3(4.0, 1.0, 0.0), 1.0, hero_mirror));
    register_sphere(point3(4.0, 1.0, 0.0), 1.0);

    // 前景对焦平面附近的双层空心玻璃球（展示内外双折射全反射光环）
    point3 bubble_center(2.4, 0.45, 1.8);
    world.add(std::make_shared<sphere>(bubble_center, 0.45, hero_glass));
    world.add(std::make_shared<sphere>(bubble_center, 0.36, hero_bubble));
    register_sphere(bubble_center, 0.45);

    // 2. 随机散落的满地彩珠（尺寸、位置、材质全部随机化）
    for (int a = -10; a <= 10; ++a) {
        for (int b = -10; b <= 10; ++b) {
            double r = random_double(0.15, 0.27);
            point3 center(
                a + random_double(0.10, 0.85),
                r,
                b + random_double(0.10, 0.85)
            );

            if (has_overlap(center, r)) {
                continue;
            }
            register_sphere(center, r);

            double choose_mat = random_double();

            if (choose_mat < 0.55) {
                // 浓彩哑光漫反射球（平方采样让饱和度更浓郁）
                color albedo = color::random() * color::random();
                auto sphere_mat = std::make_shared<lambertian>(albedo);
                world.add(std::make_shared<sphere>(center, r, sphere_mat));
            } else if (choose_mat < 0.77) {
                // 磨砂金属球（金、铜、钛灰等微粗糙高光）
                color albedo = color::random(0.55, 0.95);
                double fuzz  = random_double(0.05, 0.35);
                auto sphere_mat = std::make_shared<fuzzy_metal>(albedo, fuzz);
                world.add(std::make_shared<sphere>(center, r, sphere_mat));
            } else if (choose_mat < 0.87) {
                // 纯镜面镀铬球
                color albedo = color::random(0.78, 0.98);
                auto sphere_mat = std::make_shared<metal>(albedo);
                world.add(std::make_shared<sphere>(center, r, sphere_mat));
            } else {
                // 玻璃珠（其中一部分内部再嵌套气泡变成迷你空心玻璃珠）
                auto glass_mat = std::make_shared<dielectric>(1.50);
                world.add(std::make_shared<sphere>(center, r, glass_mat));
                if (random_chance(0.40)) {
                    auto inner_air = std::make_shared<dielectric>(1.00 / 1.50);
                    world.add(std::make_shared<sphere>(center, r * 0.78, inner_air));
                }
            }
        }
    }

    // Camera & Render
    camera cam(
        aspect_ratio,
        image_width,
        samples_per_pixel,
        max_depth,
        vfov,
        lookfrom,
        lookat,
        vup,
        defocus_angle,
        focus_dist
    );

    cam.render(world);

    return 0;
}