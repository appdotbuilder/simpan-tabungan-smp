<?php

namespace Database\Seeders;

use App\Models\SavingsTransaction;
use Illuminate\Database\Seeder;

class SavingsTransactionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create sample transactions with consistent student names for better leaderboard
        $students = [
            ['name' => 'Ahmad Rizki', 'class' => '7A'],
            ['name' => 'Siti Nurhaliza', 'class' => '7A'],
            ['name' => 'Budi Santoso', 'class' => '7B'],
            ['name' => 'Dewi Sartika', 'class' => '7B'],
            ['name' => 'Andi Wijaya', 'class' => '7C'],
            ['name' => 'Rini Kusumawati', 'class' => '8A'],
            ['name' => 'Joko Widodo', 'class' => '8A'],
            ['name' => 'Maya Sari', 'class' => '8B'],
            ['name' => 'Doni Pratama', 'class' => '8B'],
            ['name' => 'Lestari Indah', 'class' => '8C'],
            ['name' => 'Rio Fernando', 'class' => '9A'],
            ['name' => 'Putri Ayu', 'class' => '9A'],
            ['name' => 'Bayu Aji', 'class' => '9B'],
            ['name' => 'Intan Permata', 'class' => '9B'],
            ['name' => 'Fajar Nugraha', 'class' => '9C'],
        ];

        // Create multiple transactions for each student
        foreach ($students as $student) {
            $transactionCount = fake()->numberBetween(2, 8); // 2-8 transactions per student
            
            for ($i = 0; $i < $transactionCount; $i++) {
                SavingsTransaction::factory()->create([
                    'student_name' => $student['name'],
                    'student_class' => $student['class'],
                    'transaction_date' => fake()->dateTimeBetween('-3 months', 'now')->format('Y-m-d'),
                ]);
            }
        }

        // Create additional random transactions
        SavingsTransaction::factory()->count(50)->create();
    }
}