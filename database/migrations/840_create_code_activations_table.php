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
        Schema::create('code_activations', function (Blueprint $table) {
            $table->id();
            $table->string('libelle')->nullable();
            $table->string('code')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->timestamp('date_expiration')->nullable();
            $table->string('cree_par')->nullable();
            $table->string('modifie_par')->nullable();
            $table->boolean('mode')->default(1);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('code_activations');
    }
};
