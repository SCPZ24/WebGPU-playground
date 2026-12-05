#pragma once

#include "material.hpp"


class metal: public material{
private:
    color albedo;
public:
    metal(const color& _albedo): albedo(_albedo){}

    virtual bool scatter(const ray& r_in, const hit_record& rec, color& attenuation, ray& scattered) const override{
        vec3 target_dir = reflect(r_in.direction(), rec.normal);
        scattered = ray(rec.p, target_dir);
        attenuation = albedo;
        return true;
    }
};