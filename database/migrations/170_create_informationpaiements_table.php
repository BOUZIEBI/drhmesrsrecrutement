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
        Schema::create('informationpaiements', function (Blueprint $table) {
            $table->id();
            $table->double('montant');
            $table->double('frais');
            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('informationpaiements');
    }
};
