<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * App\Models\SavingsTransaction
 *
 * @property int $id
 * @property \Illuminate\Support\Carbon $transaction_date
 * @property string $student_name
 * @property string $student_class
 * @property float $amount
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|SavingsTransaction newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|SavingsTransaction newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|SavingsTransaction query()
 * @method static \Illuminate\Database\Eloquent\Builder|SavingsTransaction whereAmount($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SavingsTransaction whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SavingsTransaction whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SavingsTransaction whereStudentClass($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SavingsTransaction whereStudentName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SavingsTransaction whereTransactionDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|SavingsTransaction whereUpdatedAt($value)
 * @method static \Database\Factories\SavingsTransactionFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class SavingsTransaction extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'transaction_date',
        'student_name',
        'student_class',
        'amount',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'transaction_date' => 'date',
        'amount' => 'decimal:2',
    ];

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'savings_transactions';
}