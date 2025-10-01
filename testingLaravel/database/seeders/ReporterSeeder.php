<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class ReporterSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            "name" => "reporter",
            "email" => "reporter@gmail.com",
            "password" => Hash::make("password"),
            "role" => "reporter"
        ]);

        User::create([
            "name" => "John Doe",
            "email" => "john@newsapp.com",
            "password" => Hash::make("john123"),
            "role" => "reporter"

        ]);

        User::create([
            "name" => "Jane smith",
            "email" => "jane@newsapp.com",
            "password" => Hash::make("jane123"),
            "role" => "reporter"

        ]);
    }
}
