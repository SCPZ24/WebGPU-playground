#pragma once

#include <cmath>
#include <random>

inline constexpr double pi = 3.1415926535897932385;

inline std::mt19937& random_generator(){
    // 固定种子保证高/低采样对比时场景一致；若想每次运行完全随机可改为 generator(std::random_device{}())
    static std::mt19937 generator(20261205);
    return generator;
}

inline double random_double(){
    static std::uniform_real_distribution<double> distribution(0.0, 1.0);
    return distribution(random_generator());
}

inline double random_double(double min, double max){
    return min + (max - min) * random_double();
}

inline int random_int(int min, int max){
    std::uniform_int_distribution<int> distribution(min, max);
    return distribution(random_generator());
}

inline bool random_chance(double probability){
    return random_double() < probability;
}

inline double degrees_to_radians(double degrees){
    return degrees * pi / 180.0;
}