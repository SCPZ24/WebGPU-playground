#pragma once

#include <memory>
#include <vector>

#include "entity/geometry/shape.hpp"


class hittable_list{
private:
    std::vector<std::shared_ptr<shape>> objects;
public:
    hittable_list(){}
    hittable_list(std::shared_ptr<shape> object){ add(object); }


    void clear(){ objects.clear(); }

    void add(std::shared_ptr<shape> object){ objects.push_back(object); }

    std::optional<hit_record> hit(const ray& r, interval ray_interval) const{
        hit_record rec;
        bool hit_anything = false;
        double closest_so_far = ray_interval.max;

        for(const auto& object: objects){
            if(auto temp_rec = object->hit(r, ray_interval)){
                hit_anything = true;
                closest_so_far = temp_rec->t;
                ray_interval.max = closest_so_far;
                rec = *temp_rec;
            }
        }
        if(hit_anything){
            return rec;
        }

        return std::nullopt;
    }
};