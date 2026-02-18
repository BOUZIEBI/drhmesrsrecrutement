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
        Schema::create('paiementpostulations', function (Blueprint $table) {
            $table->softDeletes();
            $table->id();
            $table->text('description')->nullable();
            $table->string('telephone_paiement')->nullable();
            $table->string('code')->nullable();
            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->timestamp('date_paiement')->nullable();
            $table->smallInteger('mode')->nullable();
            $table->smallInteger('is_active')->default(0);
            $table->enum('statut', ['initie', 'succes', 'echec'])->default('initie');
            $table->unsignedBigInteger('payspaiement_id')->nullable();
            $table->unsignedBigInteger('moyenpaiement_id')->nullable();
            $table->unsignedBigInteger('user_id')->nullable();
            $table->unsignedBigInteger('informationpaiement_id')->nullable();
            $table->double('montantpaye')->default(0);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('paiementpostulations', function (Blueprint $table) {  
            $table->dropSoftDeletes();  
        }); 
        Schema::dropIfExists('paiementpostulations');
    }
};
