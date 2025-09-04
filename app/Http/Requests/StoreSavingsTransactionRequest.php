<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreSavingsTransactionRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'transaction_date' => 'required|date|before_or_equal:today',
            'student_name' => 'required|string|max:255',
            'student_class' => 'required|string|max:10',
            'amount' => 'required|numeric|min:0.01',
        ];
    }

    /**
     * Get custom error messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'transaction_date.required' => 'Tanggal transaksi wajib diisi.',
            'transaction_date.date' => 'Format tanggal tidak valid.',
            'transaction_date.before_or_equal' => 'Tanggal transaksi tidak boleh lebih dari hari ini.',
            'student_name.required' => 'Nama siswa wajib diisi.',
            'student_name.string' => 'Nama siswa harus berupa teks.',
            'student_name.max' => 'Nama siswa maksimal 255 karakter.',
            'student_class.required' => 'Kelas siswa wajib diisi.',
            'student_class.string' => 'Kelas siswa harus berupa teks.',
            'student_class.max' => 'Kelas siswa maksimal 10 karakter.',
            'amount.required' => 'Jumlah tabungan wajib diisi.',
            'amount.numeric' => 'Jumlah tabungan harus berupa angka.',
            'amount.min' => 'Jumlah tabungan minimal Rp 0,01.',
        ];
    }
}