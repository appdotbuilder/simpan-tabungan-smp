<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('savings_transactions', function (Blueprint $table) {
            $table->id();
            $table->date('transaction_date')->comment('Date of the savings transaction');
            $table->string('student_name')->comment('Name of the student');
            $table->string('student_class')->comment('Class of the student');
            $table->decimal('amount', 10, 2)->comment('Amount saved in IDR');
            $table->timestamps();
            
            // Indexes for performance
            $table->index(['transaction_date', 'student_name']);
            $table->index('student_name');
            $table->index('student_class');
            $table->index('transaction_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('savings_transactions');
    }
};