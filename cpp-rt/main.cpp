#include "entity/color.hpp"
#include "entity/ray.hpp"
#include "entity/vec3.hpp"

#include "entity/geometry/sphere.hpp"

#include "hittable_list.hpp"
#include "camera.hpp"

#include <iostream>


color ray_color(const ray& r, const hittable_list& world){
    auto rec = world.hit(r, interval(0, std::numeric_limits<double>::infinity()));
    if(rec != std::nullopt){
        return 0.5 * (rec->normal + color(1, 1, 1));
    }

    vec3 unit_direction = unit_vector(r.direction());
    auto a = 0.5*(unit_direction.y() + 1.0);
    return (1.0-a)*color(1.0, 1.0, 1.0) + a*color(0.5, 0.7, 1.0);
}


int main() {

    // Image

    double aspect_ratio = 16.0 / 9.0;
    int image_width = 400;

    // Calculate the image height, and ensure that it's at least 1.
    int image_height = int(image_width / aspect_ratio);
    image_height = (image_height < 1) ? 1 : image_height;


    // World

    hittable_list world;

    world.add(std::make_shared<sphere>(point3(0, 0, -1), 0.5));
    world.add(std::make_shared<sphere>(point3(0, -100.5, -1), 100));


    // Camera

    camera cam(aspect_ratio, image_width);


    // Render

    cam.render(world);
}