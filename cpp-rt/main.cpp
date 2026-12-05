#include "entity/color.hpp"
#include "entity/ray.hpp"
#include "entity/vec3.hpp"

#include "entity/geometry/sphere.hpp"

#include "hittable_list.hpp"
#include "camera.hpp"

#include <iostream>
#include <memory>

#include "entity/material/lambertian.hpp"
#include "entity/material/metal.hpp"
#include "entity/material/fuzzy_metal.hpp"
#include "entity/material/dielectric.hpp"


int main() {

    // Image

    double aspect_ratio = 16.0 / 9.0;
    int image_width = 400;
    int samples_per_pixel = 32;
    int max_depth = 50;
    int vfov = 20;
    point3 lookfrom = point3(-2, 2, 1);
    point3 lookat = point3(0, 0, -1);
    vec3   vup = vec3(0, 1, 0);


    // Material

    auto material_ground = std::make_shared<lambertian>(color(0.8, 0.8, 0.0));
    auto material_center = std::make_shared<lambertian>(color(0.1, 0.2, 0.5));
    auto material_left   = std::make_shared<dielectric>(1.50);
    auto material_bubble = std::make_shared<dielectric>(1.00 / 1.50);
    auto material_right  = std::make_shared<fuzzy_metal>(color(0.8, 0.6, 0.2), 1.0);


    // World

    hittable_list world;

    
    world.add(std::make_shared<sphere>(point3( 0.0, -100.5, -1.0), 100.0, material_ground));
    world.add(std::make_shared<sphere>(point3( 0.0,    0.0, -1.2),   0.4, material_center));
    world.add(std::make_shared<sphere>(point3(-1.0,    0.0, -1.0),   0.5, material_left));
    world.add(std::make_shared<sphere>(point3(-1.0,    0.0, -1.0),   0.4, material_bubble));
    world.add(std::make_shared<sphere>(point3( 1.0,    0.0, -1.0),   0.5, material_right));
    
    // Camera

    camera cam(aspect_ratio, image_width, samples_per_pixel, max_depth, vfov, lookfrom, lookat, vup);


    // Render

    cam.render(world);



    return 0;
}