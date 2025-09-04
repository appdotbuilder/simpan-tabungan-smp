import React, { useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';

interface SavingsTransaction {
    id: number;
    transaction_date: string;
    student_name: string;
    student_class: string;
    amount: number;
    created_at: string;
}

interface StudentLeaderboard {
    student_name: string;
    student_class: string;
    transaction_count: number;
    total_amount: number;
}

interface ClassLeaderboard {
    student_class: string;
    transaction_count: number;
    student_count: number;
    total_amount: number;
}

interface Statistics {
    totalTransactions: number;
    totalAmount: number;
    totalStudents: number;
    totalClasses: number;
}

interface Props {
    recentTransactions?: SavingsTransaction[];
    studentLeaderboard?: StudentLeaderboard[];
    classLeaderboard?: ClassLeaderboard[];
    statistics?: Statistics;
    [key: string]: unknown;
}

interface SavingsFormData {
    transaction_date: string;
    student_name: string;
    student_class: string;
    amount: string;
}

export default function Welcome({ 
    recentTransactions = [], 
    studentLeaderboard = [], 
    classLeaderboard = [],
    statistics
}: Props) {
    const { auth } = usePage<SharedData>().props;
    const [showForm, setShowForm] = useState(false);

    const { data, setData, post, processing, errors } = useForm<Required<SavingsFormData>>({
        transaction_date: new Date().toISOString().split('T')[0],
        student_name: '',
        student_class: '',
        amount: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('savings.store'), {
            onSuccess: () => {
                setShowForm(false);
                setData({
                    transaction_date: new Date().toISOString().split('T')[0],
                    student_name: '',
                    student_class: '',
                    amount: ''
                });
            }
        });
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <>
            <Head title="Aplikasi Tabungan Siswa SMP">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
                {/* Header */}
                <header className="bg-white shadow-sm dark:bg-gray-900">
                    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600">
                                    <span className="text-lg">💰</span>
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                                        TabunganKu SMP
                                    </h1>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Sistem Pencatat Tabungan Siswa
                                    </p>
                                </div>
                            </div>
                            <nav className="flex items-center space-x-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                                        >
                                            Masuk
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                                        >
                                            Daftar
                                        </Link>
                                    </>
                                )}
                            </nav>
                        </div>
                    </div>
                </header>

                <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                    {/* Hero Section */}
                    <div className="mb-12 text-center">
                        <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
                            📊 Aplikasi Tabungan Siswa SMP
                        </h2>
                        <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300">
                            Pantau dan catat transaksi tabungan siswa dengan mudah. Lihat leaderboard siswa dan kelas teraktif!
                        </p>
                        <button
                            onClick={() => setShowForm(!showForm)}
                            className="mt-6 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200"
                        >
                            ➕ Catat Transaksi Baru
                        </button>
                    </div>

                    {/* Form Section */}
                    {showForm && (
                        <div className="mb-8 rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800">
                            <h3 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
                                📝 Form Transaksi Tabungan
                            </h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Tanggal Transaksi
                                        </label>
                                        <input
                                            type="date"
                                            value={data.transaction_date}
                                            onChange={(e) => setData('transaction_date', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                            required
                                        />
                                        {errors.transaction_date && (
                                            <p className="mt-1 text-sm text-red-600">{errors.transaction_date}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Nama Siswa
                                        </label>
                                        <input
                                            type="text"
                                            value={data.student_name}
                                            onChange={(e) => setData('student_name', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                            placeholder="Masukkan nama siswa"
                                            required
                                        />
                                        {errors.student_name && (
                                            <p className="mt-1 text-sm text-red-600">{errors.student_name}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Kelas
                                        </label>
                                        <select
                                            value={data.student_class}
                                            onChange={(e) => setData('student_class', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                            required
                                        >
                                            <option value="">Pilih Kelas</option>
                                            <option value="7A">7A</option>
                                            <option value="7B">7B</option>
                                            <option value="7C">7C</option>
                                            <option value="8A">8A</option>
                                            <option value="8B">8B</option>
                                            <option value="8C">8C</option>
                                            <option value="9A">9A</option>
                                            <option value="9B">9B</option>
                                            <option value="9C">9C</option>
                                        </select>
                                        {errors.student_class && (
                                            <p className="mt-1 text-sm text-red-600">{errors.student_class}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Jumlah Tabungan (Rp)
                                        </label>
                                        <input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={data.amount}
                                            onChange={(e) => setData('amount', e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                            placeholder="0"
                                            required
                                        />
                                        {errors.amount && (
                                            <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
                                        )}
                                    </div>
                                </div>
                                <div className="flex space-x-3">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="rounded-lg bg-green-600 px-6 py-2 font-medium text-white hover:bg-green-700 disabled:opacity-50"
                                    >
                                        {processing ? 'Menyimpan...' : '💾 Simpan Transaksi'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowForm(false)}
                                        className="rounded-lg bg-gray-300 px-6 py-2 font-medium text-gray-700 hover:bg-gray-400 dark:bg-gray-600 dark:text-white dark:hover:bg-gray-500"
                                    >
                                        Batal
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Statistics Cards */}
                    {statistics && (
                        <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-500">
                                            <span className="text-white">📊</span>
                                        </div>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                                                Total Transaksi
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900 dark:text-white">
                                                {statistics.totalTransactions.toLocaleString('id-ID')}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-green-500">
                                            <span className="text-white">💰</span>
                                        </div>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                                                Total Tabungan
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900 dark:text-white">
                                                {formatCurrency(statistics.totalAmount)}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-purple-500">
                                            <span className="text-white">👥</span>
                                        </div>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                                                Total Siswa
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900 dark:text-white">
                                                {statistics.totalStudents}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-orange-500">
                                            <span className="text-white">🏫</span>
                                        </div>
                                    </div>
                                    <div className="ml-5 w-0 flex-1">
                                        <dl>
                                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                                                Total Kelas
                                            </dt>
                                            <dd className="text-lg font-medium text-gray-900 dark:text-white">
                                                {statistics.totalClasses}
                                            </dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Student Leaderboard */}
                        <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800">
                            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                                🏆 Leaderboard Siswa Teraktif
                            </h3>
                            <div className="space-y-3">
                                {studentLeaderboard.length > 0 ? (
                                    studentLeaderboard.map((student, index) => (
                                        <div
                                            key={`${student.student_name}-${student.student_class}`}
                                            className={`flex items-center justify-between rounded-lg p-3 ${
                                                index === 0
                                                    ? 'bg-gradient-to-r from-yellow-100 to-yellow-200 dark:from-yellow-900 dark:to-yellow-800'
                                                    : index === 1
                                                    ? 'bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600'
                                                    : index === 2
                                                    ? 'bg-gradient-to-r from-orange-100 to-orange-200 dark:from-orange-900 dark:to-orange-800'
                                                    : 'bg-gray-50 dark:bg-gray-700'
                                            }`}
                                        >
                                            <div className="flex items-center space-x-3">
                                                <span className="text-lg">
                                                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`}
                                                </span>
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">
                                                        {student.student_name}
                                                    </p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        Kelas {student.student_class}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-gray-900 dark:text-white">
                                                    {student.transaction_count}x
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    {formatCurrency(student.total_amount)}
                                                </p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-center text-gray-500 dark:text-gray-400">
                                        Belum ada data transaksi
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Class Leaderboard */}
                        <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800">
                            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                                🏫 Leaderboard Kelas Teraktif
                            </h3>
                            <div className="space-y-3">
                                {classLeaderboard.length > 0 ? (
                                    classLeaderboard.map((classData, index) => (
                                        <div
                                            key={classData.student_class}
                                            className={`flex items-center justify-between rounded-lg p-3 ${
                                                index === 0
                                                    ? 'bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800'
                                                    : index === 1
                                                    ? 'bg-gradient-to-r from-indigo-100 to-indigo-200 dark:from-indigo-900 dark:to-indigo-800'
                                                    : index === 2
                                                    ? 'bg-gradient-to-r from-purple-100 to-purple-200 dark:from-purple-900 dark:to-purple-800'
                                                    : 'bg-gray-50 dark:bg-gray-700'
                                            }`}
                                        >
                                            <div className="flex items-center space-x-3">
                                                <span className="text-lg">
                                                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`}
                                                </span>
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">
                                                        Kelas {classData.student_class}
                                                    </p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        {classData.student_count} siswa
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-gray-900 dark:text-white">
                                                    {classData.transaction_count}x
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    {formatCurrency(classData.total_amount)}
                                                </p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-center text-gray-500 dark:text-gray-400">
                                        Belum ada data kelas
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Recent Transactions */}
                        <div className="rounded-xl bg-white p-6 shadow-lg dark:bg-gray-800">
                            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                                📝 Transaksi Terbaru
                            </h3>
                            <div className="space-y-3">
                                {recentTransactions.length > 0 ? (
                                    recentTransactions.map((transaction) => (
                                        <div
                                            key={transaction.id}
                                            className="rounded-lg bg-gray-50 p-3 dark:bg-gray-700"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">
                                                        {transaction.student_name}
                                                    </p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        {transaction.student_class} • {formatDate(transaction.transaction_date)}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-green-600 dark:text-green-400">
                                                        {formatCurrency(transaction.amount)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-center text-gray-500 dark:text-gray-400">
                                        Belum ada transaksi
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Features Section */}
                    <div className="mt-12 rounded-xl bg-white p-8 shadow-lg dark:bg-gray-800">
                        <h3 className="mb-6 text-center text-2xl font-bold text-gray-900 dark:text-white">
                            ✨ Fitur Aplikasi
                        </h3>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            <div className="text-center">
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl dark:bg-blue-900">
                                    📊
                                </div>
                                <h4 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                                    Pencatatan Transaksi
                                </h4>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Catat transaksi tabungan siswa dengan mudah dan akurat
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 text-2xl dark:bg-yellow-900">
                                    🏆
                                </div>
                                <h4 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                                    Leaderboard Siswa
                                </h4>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Melihat siswa teraktif berdasarkan frekuensi menabung
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-2xl dark:bg-green-900">
                                    🏫
                                </div>
                                <h4 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                                    Leaderboard Kelas
                                </h4>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Pantau kelas teraktif berdasarkan total transaksi siswa
                                </p>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="mt-12 bg-white py-8 dark:bg-gray-900">
                    <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Aplikasi Tabungan Siswa SMP - Membantu mengelola dan memantau tabungan siswa dengan efektif
                        </p>
                        <p className="mt-2 text-xs text-gray-500 dark:text-gray-500">
                            Built with ❤️ menggunakan Laravel & React
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}