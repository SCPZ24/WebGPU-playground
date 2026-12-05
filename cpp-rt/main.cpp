#include "entity/color.hpp"
#include "entity/ray.hpp"
#include "entity/vec3.hpp"

#include "entity/geometry/sphere.hpp"

#include "hittable_list.hpp"
#include "camera.hpp"

#include <iostream>


int main() {

    // Image

    double aspect_ratio = 16.0 / 9.0;
    int image_width = 400;
    int samples_per_pixel = 32;
    int max_depth = 8;

    // Calculate the image height, and ensure that it's at least 1.
    int image_height = int(image_width / aspect_ratio);
    image_height = (image_height < 1) ? 1 : image_height;


    // World

    hittable_list world;

    world.add(std::make_shared<sphere>(point3(0, 0, -1), 0.5));
    world.add(std::make_shared<sphere>(point3(0, -100.5, -1), 100));


    // Camera

    camera cam(aspect_ratio, image_width, samples_per_pixel, max_depth);


    // Render

    cam.render(world);
}