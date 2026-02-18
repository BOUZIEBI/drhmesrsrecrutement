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
        Schema::create('paysuemoa_moyenpaiements', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('paysuemoa_id')->nullable();
            $table->unsignedBigInteger('moyenpaiement_id')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('paysuemoa_moyenpaiements');
    }
};
