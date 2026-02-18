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
        Schema::create('domainereesaos', function (Blueprint $table) {
            $table->softDeletes();
            $table->id();
            $table->string('libelle')->nullable();
            $table->string('code')->nullable();
            $table->string('cree_par')->nullable();
            $table->timestamp('cree_le')->nullable();
            $table->string('modifie_par')->nullable();
            $table->timestamp('modifie_le')->nullable();
            $table->smallInteger('mode')->nullable();
            $table->unsignedBigInteger('typeconcours_id')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('domainereesaos', function (Blueprint $table) {  
            $table->dropSoftDeletes();  
        }); 
        Schema::dropIfExists('domainereesaos');
    }
};
