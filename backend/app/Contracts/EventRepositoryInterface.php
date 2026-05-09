<?php

namespace App\Contracts;

interface EventRepositoryInterface
{
    public function getAll(array $filters = []);
    public function getById(string $id);
    public function create(array $data);
    public function update(string $id, array $data);
    public function delete(string $id);
    public function findNearby(float $lat, float $lng, float $radiusInKm);
}
