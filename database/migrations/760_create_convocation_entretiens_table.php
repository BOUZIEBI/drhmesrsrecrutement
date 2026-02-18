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
        Schema::create('convocation_entretiens', function (Blueprint $table) {
            $table->id();
            $table->string('code')->nullable();
            $table->string('centre')->nullable();
            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
            $table->unsignedBigInteger('user_id')->nullable();
            $table->unsignedBigInteger('postulation_id')->nullable();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('convocation_entretiens');
    }
};
