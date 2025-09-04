<?php

use App\Models\SavingsTransaction;

it('can view savings page', function () {
    $response = $this->get('/');

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => 
        $page->component('welcome')
            ->has('recentTransactions')
            ->has('studentLeaderboard')
            ->has('classLeaderboard')
            ->has('statistics')
    );
});

it('can create savings transaction', function () {
    $transactionData = [
        'transaction_date' => '2024-01-15',
        'student_name' => 'Ahmad Rizki',
        'student_class' => '7A',
        'amount' => '25000',
    ];

    $response = $this->post('/', $transactionData);

    $response->assertRedirect('/');
    $response->assertSessionHas('success', 'Transaksi tabungan berhasil dicatat!');

    $this->assertDatabaseHas('savings_transactions', [
        'student_name' => 'Ahmad Rizki',
        'student_class' => '7A',
        'amount' => 25000.00,
    ]);
});

it('validates required fields', function () {
    $response = $this->post('/', []);

    $response->assertSessionHasErrors([
        'transaction_date',
        'student_name',
        'student_class',
        'amount',
    ]);
});

it('validates future dates', function () {
    $futureDate = now()->addDay()->format('Y-m-d');

    $response = $this->post('/', [
        'transaction_date' => $futureDate,
        'student_name' => 'Test Student',
        'student_class' => '7A',
        'amount' => '10000',
    ]);

    $response->assertSessionHasErrors(['transaction_date']);
});

it('validates minimum amount', function () {
    $response = $this->post('/', [
        'transaction_date' => '2024-01-15',
        'student_name' => 'Test Student',
        'student_class' => '7A',
        'amount' => '0',
    ]);

    $response->assertSessionHasErrors(['amount']);
});

it('displays leaderboards correctly', function () {
    // Create test data
    SavingsTransaction::factory()->create([
        'student_name' => 'Ahmad Rizki',
        'student_class' => '7A',
        'amount' => 10000,
    ]);

    SavingsTransaction::factory()->create([
        'student_name' => 'Ahmad Rizki',
        'student_class' => '7A',
        'amount' => 15000,
    ]);

    SavingsTransaction::factory()->create([
        'student_name' => 'Siti Nurhaliza',
        'student_class' => '7B',
        'amount' => 20000,
    ]);

    $response = $this->get('/');

    $response->assertInertia(fn ($page) =>
        $page->has('studentLeaderboard')
            ->has('classLeaderboard')
            ->has('statistics')
    );
});