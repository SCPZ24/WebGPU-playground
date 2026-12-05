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


int main() {

    // Image

    double aspect_ratio = 16.0 / 9.0;
    int image_width = 400;
    int samples_per_pixel = 32;
    int max_depth = 8;


    // Material

    auto material_ground = std::make_shared<lambertian>(color(0.8, 0.8, 0.0));
    auto material_center = std::make_shared<lambertian>(color(0.1, 0.2, 0.5));
    auto material_left   = std::make_shared<metal>(color(0.8, 0.8, 0.8));
    auto material_right  = std::make_shared<fuzzy_metal>(color(0.8, 0.6, 0.2), 0.3);


    // World

    hittable_list world;

    
    world.add(std::make_shared<sphere>(point3( 0.0, -100.5, -1.0), 100.0, material_ground));

    world.add(std::make_shared<sphere>(point3( 0.0,    0.0, -1.2),   0.5, material_center));
    world.add(std::make_shared<sphere>(point3(-1.0,    0.0, -1.0),   0.5, material_left));
    world.add(std::make_shared<sphere>(point3( 1.0,    0.0, -1.0),   0.5, material_right));
    
    // Camera

    camera cam(aspect_ratio, image_width, samples_per_pixel, max_depth);


    // Render

    cam.render(world);
}