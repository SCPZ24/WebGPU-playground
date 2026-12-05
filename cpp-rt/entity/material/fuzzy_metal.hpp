#pragma once

#include "material.hpp"


class fuzzy_metal : public material{
private:
    color albedo;
    double fuzz;
public:
    fuzzy_metal(const color& _albedo, double _fuzz): albedo(_albedo), fuzz(_fuzz < 1 ? _fuzz : 1){};

    virtual bool scatter(const ray& r_in, const hit_record& rec, color& attenuation, ray& scattered) const override{
        vec3 reflected = unit_vector(reflect(r_in.direction(), rec.normal));
        reflected += fuzz * random_unit_vector();

        scattered = ray(rec.p, reflected);
        attenuation = albedo;
        return (dot(scattered.direction(), rec.normal) > 0);
    }
};