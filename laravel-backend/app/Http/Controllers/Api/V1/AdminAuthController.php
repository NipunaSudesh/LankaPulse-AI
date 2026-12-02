<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminAuthController extends Controller
{
    public function register(Request $request){
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|confirmed|min:8',
            'role' => 'required|string|in:admin,user',
        ]);
        $admin =User::create([
             'name' => $validatedData['name'],
            'email' => $validatedData['email'],
           'password' => $validatedData['password'],
            'role' => $validatedData['role'],
        ]);
         $token = $admin->createToken('auth_token')->plainTextToken;
        return response()->json([
            'success' => true,
            'message' => 'Admin registered successfully',
            'admin' => $admin,
            'token' => $token,
            'token_type' => 'Bearer',
        ],201);
    }

public function login(Request $request){
    $validatedData =$request->validate([
        'email' => 'required|string|email',
        'password' => 'required|string',
    ]);
    $admin =User::where('email', $validatedData['email'])->first();
    if(!$admin || !Hash::check($validatedData['password'], $admin->password)){
        return response()->json([
            'success' => false,
            'message' => 'Invalid credentials',
        ],401);
    }
    $token = $admin->createToken('auth_token')->plainTextToken;
    return response()->json([
        'success' => true,
        'message' => 'Admin logged in successfully',
        'admin' => $admin,
        'token' => $token,
        'token_type' => 'Bearer',
    ],200);
}
public function logout(Request $request){
    $request->user()->currentAccessToken()->delete();
    return response()->json([
        'success' => true,
        'message' => 'Admin logged out successfully',
    ],200);     
}
   public function me(Request $request)
    {
        return response()->json([
            'success' => true,
            'admin' => $request->user(),
        ]);
    }
}
