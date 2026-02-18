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
        Schema::create('inscriptions', function (Blueprint $table) {
            $table->id();
            $table->string('telephone_paiement')->nullable();
            $table->string('code')->nullable();
            $table->string('codecandidat')->nullable();
            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
            $table->smallInteger('is_active')->default(0);
            $table->unsignedBigInteger('payspaiement_id')->nullable();
            $table->unsignedBigInteger('moyenpaiement_id')->nullable();
            $table->unsignedBigInteger('user_id')->nullable();
            $table->double('montantpaye')->default(0);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inscriptions');
    }
};
