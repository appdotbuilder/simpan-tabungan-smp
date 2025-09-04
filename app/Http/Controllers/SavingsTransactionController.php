<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreSavingsTransactionRequest;
use App\Models\SavingsTransaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class SavingsTransactionController extends Controller
{
    /**
     * Display a listing of the resource with leaderboards.
     */
    public function index()
    {
        // Recent transactions
        $recentTransactions = SavingsTransaction::orderBy('created_at', 'desc')
            ->limit(10)
            ->get();

        // Student leaderboard (by frequency)
        $studentLeaderboard = SavingsTransaction::select('student_name', 'student_class')
            ->selectRaw('COUNT(*) as transaction_count')
            ->selectRaw('SUM(amount) as total_amount')
            ->groupBy('student_name', 'student_class')
            ->orderBy('transaction_count', 'desc')
            ->limit(10)
            ->get();

        // Class leaderboard (by frequency)
        $classLeaderboard = SavingsTransaction::select('student_class')
            ->selectRaw('COUNT(*) as transaction_count')
            ->selectRaw('COUNT(DISTINCT student_name) as student_count')
            ->selectRaw('SUM(amount) as total_amount')
            ->groupBy('student_class')
            ->orderBy('transaction_count', 'desc')
            ->limit(10)
            ->get();

        // Summary statistics
        $totalTransactions = SavingsTransaction::count();
        $totalAmount = SavingsTransaction::sum('amount');
        $totalStudents = SavingsTransaction::distinct('student_name')->count();
        $totalClasses = SavingsTransaction::distinct('student_class')->count();

        return Inertia::render('welcome', [
            'recentTransactions' => $recentTransactions,
            'studentLeaderboard' => $studentLeaderboard,
            'classLeaderboard' => $classLeaderboard,
            'statistics' => [
                'totalTransactions' => $totalTransactions,
                'totalAmount' => $totalAmount,
                'totalStudents' => $totalStudents,
                'totalClasses' => $totalClasses,
            ],
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreSavingsTransactionRequest $request)
    {
        SavingsTransaction::create($request->validated());

        return redirect()->route('savings.index')
            ->with('success', 'Transaksi tabungan berhasil dicatat!');
    }
}