#pragma once

#include <cmath>
#include <iostream>

#include "../utils.hpp"


inline constexpr double small_value = 1e-8;


class vec3{
private:
    double elements[3];
public:
    vec3(): elements{0, 0, 0} {}
    vec3(double e0, double e1, double e2): elements{e0, e1, e2} {}

    vec3 operator-() const{
        return {-elements[0], -elements[1], -elements[2]};
    }
    
    double operator[](int i) const{
        return elements[i];
    }
    double& operator[](int i){
        return elements[i];
    }
    double x() const{
        return elements[0];
    }
    double& x(){
        return elements[0];
    }
    double y() const{
        return elements[1];
    }
    double& y(){
        return elements[1];
    }
    double z() const{
        return elements[2];
    }
    double& z(){
        return elements[2];
    }

    vec3& operator+=(const vec3 &v){
        elements[0] += v.elements[0];
        elements[1] += v.elements[1];
        elements[2] += v.elements[2];
        return *this;
    }

    vec3& operator*=(const double t){
        elements[0] *= t;
        elements[1] *= t;
        elements[2] *= t;
        return *this;
    }

    vec3& operator/=(const double t){
        return *this *= 1/t;
    }

    inline double length_squared() const{
        return elements[0]*elements[0] + elements[1]*elements[1] + elements[2]*elements[2];
    }

    inline double length() const{
        return std::sqrt(length_squared());
    }

    inline bool near_zero() const{
        return (std::fabs(elements[0]) < small_value) && (std::fabs(elements[1]) < small_value) && (std::fabs(elements[2]) < small_value);
    }


    static vec3 random(){
        return {random_double(), random_double(), random_double()};
    }
    static vec3 random(double min, double max){
        return {random_double(min, max), random_double(min, max), random_double(min, max)};
    }
};


using point3 = vec3;   // 3D point;


inline std::ostream& operator<<(std::ostream &out, const vec3 &v){
    return out << v[0] << ' ' << v[1] << ' ' << v[2];
}

inline vec3 operator+(const vec3 &u, const vec3 &v){
    return {u[0] + v[0], u[1] + v[1], u[2] + v[2]};
}

inline vec3 operator-(const vec3 &u, const vec3 &v){
    return {u[0] - v[0], u[1] - v[1], u[2] - v[2]};
}

inline vec3 operator*(const vec3 &u, const vec3 &v){
    return {u[0] * v[0], u[1] * v[1], u[2] * v[2]};
}

inline vec3 operator*(const vec3 &v, double t){
    return {t*v[0], t*v[1], t*v[2]};
}

inline vec3 operator*(double t, const vec3 &v){
    return {t*v[0], t*v[1], t*v[2]};
}

inline vec3 operator/(vec3 v, double t){
    return (1/t) * v;
}

inline double dot(const vec3 &u, const vec3 &v){
    return u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
}

inline vec3 cross(const vec3 &u, const vec3 &v){
    return {u[1] * v[2] - u[2] * v[1],
            u[2] * v[0] - u[0] * v[2],
            u[0] * v[1] - u[1] * v[0]};
}

inline vec3 unit_vector(vec3 v){
    return v / v.length();
}

inline vec3 random_unit_vector(){
    while(true){
        vec3 v = vec3::random(-1, 1);
        double len = v.length_squared();
        if(1e-160 < len && len <= 1){
            return v / std::sqrt(len);
        }
    }
}

inline vec3 random_unit_hemisphere(const vec3& normal){
    vec3 on_unit_sphere = random_unit_vector();
    return dot(on_unit_sphere, normal) > 0 ? on_unit_sphere : -on_unit_sphere;
}

inline vec3 random_unit_disk(){
    while(true){
        vec3 v = vec3(random_double(-1, 1), random_double(-1, 1), 0);
        if(v.length_squared() < 1){
            return v;
        }
    }
}

inline vec3 reflect(const vec3& vec, const vec3& normal){
    return vec - 2 * dot(vec, normal) * normal;
}

inline vec3 refract(const vec3& vec, const vec3& normal, double refract_rate){
    double cos_theta = std::fmin(dot(-vec, normal), 1);

    vec3 r_out_perp = refract_rate * (vec + cos_theta * normal);
    vec3 r_out_parallel = -std::sqrt(std::fabs(1 - r_out_perp.length_squared())) * normal;
    return r_out_perp + r_out_parallel;
}