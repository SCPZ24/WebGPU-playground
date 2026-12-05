#pragma once 

#include "material.hpp"


class dielectric : public material{
private:
    double refract_rate;

    static double reflectance(double cosine, double refract_rate){
        auto r0 = (1-refract_rate) / (1+refract_rate);
        r0 = r0*r0;
        return r0 + (1-r0)*std::pow((1 - cosine), 5);
    }
public:
    dielectric(double _refract_rate): refract_rate(_refract_rate){}

    bool scatter(const ray& r_in, const hit_record& rec, color& attenuation, ray& scattered) const override{
        attenuation = color(1.0, 1.0, 1.0);
        double rr = rec.front_face ? (1.0 / refract_rate) : refract_rate;

        vec3 unit_direction = unit_vector(r_in.direction());

        double cos_theta = std::fmin(dot(-unit_direction, rec.normal), 1.0);
        double sin_theta = std::sqrt(1.0 - cos_theta*cos_theta);
        vec3 direction;

        if(rr * sin_theta > 1.0 || reflectance(cos_theta, rr) > random_double()){
            direction = reflect(unit_direction, rec.normal);
        }else{
            direction = refract(unit_direction, rec.normal, rr);
        }

        scattered = ray(rec.p, direction);
        return true;
    }
};