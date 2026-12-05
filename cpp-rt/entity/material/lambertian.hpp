#pragma once

#include "material.hpp"


class lambertian: public material{
private:
    color albedo;
public:
    lambertian(const color& _albedo): albedo(_albedo){}

    virtual bool scatter(const ray& r_in, const hit_record& rec, color& attenuation, ray& scattered) const override{
        vec3 target_dir = rec.normal + random_unit_vector();
        if(target_dir.near_zero()){
            target_dir = rec.normal;
        }
        scattered = ray(rec.p, target_dir);
        attenuation = albedo;
        return true;
    }
};