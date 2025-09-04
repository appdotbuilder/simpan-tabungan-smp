<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SavingsTransaction>
 */
class SavingsTransactionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $classes = ['7A', '7B', '7C', '8A', '8B', '8C', '9A', '9B', '9C'];
        
        return [
            'transaction_date' => fake()->dateTimeBetween('-6 months', 'now')->format('Y-m-d'),
            'student_name' => fake()->name(),
            'student_class' => fake()->randomElement($classes),
            'amount' => fake()->randomFloat(2, 5000, 50000), // IDR 5,000 to 50,000
        ];
    }

    /**
     * Indicate that this is a large transaction.
     */
    public function largeTransaction(): static
    {
        return $this->state(fn (array $attributes) => [
            'amount' => fake()->randomFloat(2, 50000, 100000),
        ]);
    }

    /**
     * Indicate that this is a small transaction.
     */
    public function smallTransaction(): static
    {
        return $this->state(fn (array $attributes) => [
            'amount' => fake()->randomFloat(2, 1000, 10000),
        ]);
    }
}