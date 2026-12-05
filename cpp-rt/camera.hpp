#pragma once

#include "utils.hpp"
#include "hittable_list.hpp"
#include "entity/color.hpp"
#include "entity/material/material.hpp"


class camera{
private:
    double aspect_ratio = 1.0;
    int    image_width  = 100;
    int    samples_per_pixel = 32;
    int    max_depth = 8;

    double vfov = 90; //垂直方向视角(field of view)
    point3 lookfrom = point3(0, 0, 0);
    point3 lookat = point3(0, 0, -1);
    vec3   vup = vec3(0, 1, 0);

    double defocus_angle = 0;
    double focus_dist = 10;

    int    image_height;
    point3 center;
    point3 pixel00_loc;
    vec3   pixel_delta_u;
    vec3   pixel_delta_v;
    vec3   u, v, w;

    vec3   defocus_disk_u;
    vec3   defocus_disk_v;

    double pixel_sample_scale;


    color ray_color(const ray& r, int depth, const hittable_list& world) const{
        if(depth <= 0){
            return color(0, 0, 0);
        }

        auto rec = world.hit(r, interval(0.001, std::numeric_limits<double>::infinity()));

        if(rec != std::nullopt){
            ray scattered;
            color attenuation;
            
            if(rec->material_ptr->scatter(r, *rec, attenuation, scattered)){
                return attenuation * ray_color(scattered, depth-1, world);
            }
            return color(0, 0, 0);
        }

        vec3 unit_direction = unit_vector(r.direction());
        auto a = 0.4*(unit_direction.y() + 1.0);
        return (1.0-a)*color(1.0, 1.0, 1.0) + a*color(0.5, 0.7, 1.0);
    }

    ray sample_ray(int i, int j) const{
        vec3 offset = sample_square();
        auto pixel_sample = pixel00_loc + ((i + offset.x()) * pixel_delta_u) + ((j + offset.y()) * pixel_delta_v);

        auto ray_origin = defocus_angle <= 0 ? center : sample_defocus_disk();
        auto ray_direction = pixel_sample - ray_origin;

        return ray(ray_origin, ray_direction);
    }

    vec3 sample_square() const{
        return vec3(random_double() - 0.5, random_double() - 0.5, 0);
    }

    point3 sample_defocus_disk() const{
        vec3 p = random_unit_disk();
        return center + p.x() * defocus_disk_u + p.y() * defocus_disk_v;
    }

public:
    camera(double _aspect_ratio, int _image_width, int _samples_per_pixel,
        int _max_depth,
        double _vfov, point3 _lookfrom, point3 _lookat, vec3 _vup,
        double _defocus_angle, double _focus_dist):
    aspect_ratio(_aspect_ratio), image_width(_image_width), samples_per_pixel(_samples_per_pixel),
    max_depth(_max_depth),
    vfov(_vfov), lookfrom(_lookfrom), lookat(_lookat), vup(_vup),
    defocus_angle(_defocus_angle), focus_dist(_focus_dist)
    {
        image_height = int(image_width / aspect_ratio);
        image_height = (image_height < 1) ? 1 : image_height;
        pixel_sample_scale = 1.0 / samples_per_pixel;

        double theta = degrees_to_radians(vfov);
        double h = std::tan(theta/2);
        double viewport_height = 2.0 * h * focus_dist;

        double viewport_width = viewport_height * (double(image_width)/image_height);
        center = lookfrom;

        w = unit_vector(lookfrom - lookat);
        u = unit_vector(cross(vup, w));
        v = cross(w, u);

        auto viewport_u = viewport_width * u;
        auto viewport_v = viewport_height * -v;

        pixel_delta_u = viewport_u / image_width;
        pixel_delta_v = viewport_v / image_height;

        auto viewport_upper_left = center - (focus_dist * w) - viewport_u/2 - viewport_v/2;
        pixel00_loc = viewport_upper_left + 0.5 * (pixel_delta_u + pixel_delta_v);

        double defocus_radius = focus_dist * std::tan(degrees_to_radians(defocus_angle/2));
        defocus_disk_u = u * defocus_radius;
        defocus_disk_v = v * defocus_radius;
    }

    void render(const hittable_list& world) const{
        std::cout << "P3\n" << image_width << ' ' << image_height << "\n255\n";

        for(int j = 0; j < image_height; ++j){
            std::clog << "\rScanlines remaining: " << (image_height - j) << ' ' << std::flush;
            for(int i = 0; i < image_width; ++i){
                color temp_color(0, 0, 0);

                for(int sample = 0; sample < samples_per_pixel; ++sample){
                    ray r = sample_ray(i, j);
                    temp_color += ray_color(r, max_depth, world);
                }

                write_color(std::cout, temp_color * pixel_sample_scale);
            }
        }

        std::clog << "\rDone.                 \n";
    }
};