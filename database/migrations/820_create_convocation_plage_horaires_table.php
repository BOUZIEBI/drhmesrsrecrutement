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
        Schema::create('convocation_plage_horaires', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('convocation_entretien_id')->nullable();
            $table->unsignedBigInteger('plage_horaire_entretien_id')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('convocation_plage_horaires');
    }
};
