<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title>DrhmesrsRecrutement</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,600&display=swap" rel="stylesheet" />
        <script src="https://cdn.tailwindcss.com"></script>
    
        <style>
          
                .titre-email{
                    font-size:1.8rem;font-weight:700
                }
                .contenu-mail{
                    font-size:16px;margin-bottom:30px
                }
                .contenu-mail b{
                    color:#0080ff
                }
                .code-activation{
                    font-size:1.8rem;font-weight:700
                }
                .barres-espacement{
                    margin-top:40px;
                    margin-bottom:40px;
                    font-weight:200;
                    color:gray
                }
                .temps-expiration, .condition-securite{
                    color:gray;font-size:14px;
                    margin-bottom:10px
                }
        </style>
        <style>
            body { font-family: 'Inter', sans-serif; }
            .bande-couleur-green{
                background-color:green;
                height:30px;
                width:100%
            }
            .image-mesrs-drh-armoiries-republique{
                display:flex;
                flex-direction: row;
                align-items: center;
                justify-content: space-between;
                margin-top:30px;
            }
            .logo-mesrs-drh{
                margin-left:20px
            }
            .logo-armoiries-republique{
                margin-left:220px
            }
            .libelle-concours-fiche{
                border : 7px solid #000000;
                background-color:#90EE90;
                margin-top:20px;
            }
            .titre-moyen-h3{
                font-size:1.4rem;
                text:black;
                text-align:center;
                margin-top:20px;
            }
            .titre-moyen-bottom{
                margin-top:-24px
            }
            .fiche-inscription-h1{
                font-size:1.4rem;
                text:black;
                text-align:center;
                margin-top:-15px;
                margin-bottom:20px;
            }
            .informations-candidat{
                margin-top:80px;
                width:100%
            }
           
            .informations-candidat-block-1 {
              width:55%
            }
            .informations-candidat-block-2{
               position:absolute;
               top:290px;
               right:0px;
               width:45%;
            }
            .informations-candidat-block-1 span{
                font-size:14px!important;
                font-weight:bolder;
                margin-bottom:-10px!important
            }
            .informations-candidat-block-2 .image-utilisateur-section{
                text-align:right;
            }
            .information {
                font-size:14px!important;
                font-weight:normal;
                margin-bottom:-10px!important;
            }

            .informations-relatives-candidat, .informations-relatives-concours{
                border: 1px solid #000000;
                margin-top:20px;
                padding:0px!important;
            }
            .informations-relatives-concours{
                margin-top:40px;
            }

            .informations-relatives-candidat .titre-informations-relatives-candidat p , .informations-relatives-concours .titre-informations-relatives-concours p{
                background-color:#90EE90;
                margin-top:0px;
                padding-top: 5px;
                padding-bottom:5px;
                text-align:center;
                border-bottom:1px solid #000000;
                margin-bottom:0px;
                font-size:1.2rem;
                font-weight:bolder;
            }
            .informations-relatives-candidat .donnees-informations-relatives-candidat {
                margin-left:10px;
                margin-right:10px;
            }
            .informations-relatives-candidat .donnees-informations-relatives-candidat p{
               font-size:14px!important;
            }
            .informations-relatives-candidat .donnees-informations-relatives-candidat p span{
               font-weight:bolder;
            }
            
            .informations-relatives-concours .donnees-informations-relatives-concours {
                margin-left:10px;
                margin-right:10px;
            }
            .informations-relatives-concours .donnees-informations-relatives-concours p{
               font-size:14px!important;
            }
            .informations-relatives-concours .donnees-informations-relatives-concours p span{
               font-weight:bolder;
            }
           
            .informations-paiement{
                margin-top:30px;
                margin-left:40px;
                font-weight:normal;
                line-height:0px
            }
            .informations-paiement .informations-paiements-h1{
                font-size:14px!important;
                font-weight:bolder;
                color:green;
            }
            .postulation-h1{
                font-size:14px!important;
                font-weight:bolder;
                color:green;
            }
            .informations-paiement p span{
                color:orange;
                font-weight:medium;
            }
            .informations-paiement p {
                line-height:18px
            }
            .date-impression{
                margin-top:20rem
            }
            .date-impression p{
                text-align:right;
                font-weight:medium;
            }
            .date-impression p span{
                font-weight:bolder;
                color:black;
            }
        </style>
    </head>
    <body class="antialiased">
         @php
            use Carbon\Carbon;
            $today_date = Carbon::now()->format('d-m-Y H:i:s ');
        @endphp
        <div class="relative min-h-screen ">
           
            <div class=" ">
                
                <div class="mt-0">
                   
                    <div class="bg-white p-6">
                        
                        <div class=" image-mesrs-drh-armoiries-republique  ">
                            <img class="logo-mesrs-drh" src="{{ $logomesrsdrh }}" style="width:230px; height: 80px;">
                            <img class="logo-armoiries-republique" src="{{ $photoarmoiriesrepublique }}" style="width:200px; height: 80px; ">
                        </div>
                        <div class=" libelle-concours-fiche ">
                            <h3 class=" titre-moyen-h3 " >RECRUTEMENT {{ $concourslance->typesession->code=="SC" ? "SESSION COMPLEMENTAIRE ": " SESSION " }} {{ $concourslance->anneeconcours }} </h3>
                            <h1 class="fiche-inscription-h1"> RECEPISSE DE DEPOT DE DOSSIERS </h1>
                        </div>
                        
                        <section class=" informations-candidat ">
                            <section class=" informations-candidat-block-1 " >
                                <section>
                                    <p> Numéro Candidat : <span>{{ $utilisateur->numerocandidat }}</span> </p>
                                    <p> Date d'enregistrement : <span> {{ $postulation->datevalidationcontroleur ? date('d-m-Y H:i:s',strtotime($postulation->datevalidationcontroleur)) : "" }} </span> </p>
                                </section>
                            </section>
                            <section class=" informations-candidat-block-2 " >
                                <section class=" image-utilisateur-section ">
                                    <img class="image-utilisateur" src="{{ $imageutilisateur }}" style="width:120px; height: 120px; ">
                                </section>
                            </section>
                        </section>

                        <section class=" informations-relatives-candidat ">
                            <section class=" titre-informations-relatives-candidat " >
                                <p> INFORMATIONS RELATIVES AU CANDIDAT </p>
                            </section>
                            <section class=" donnees-informations-relatives-candidat " >
                                <p> Nom et prénoms :  <span> {{ $utilisateur->nom." ".$utilisateur->prenoms }} </span> </p>
                                <p> Pièce d'identité :  <span> {{ $utilisateur->numeropiece }} </span> </p>
                                <p> Date de Naissance : <span> {{$utilisateur->datenaissance ? date('d-m-Y',strtotime($utilisateur->datenaissance)) : "" }} </span> </p>
                                <p> Lieu de Naissance : <span> {{ $utilisateur->lieunaissance }} </span> </p>
                                <p> Numéro de téléphone : <span> {{ $utilisateur->telephone }} </span> </p>
                                <p> Email :  <span> {{ $utilisateur->email }} </span> </p>
                            </section>
                        </section>
                        <section class=" informations-relatives-concours ">
                            <section class=" titre-informations-relatives-concours " >
                                <p> INFORMATIONS RELATIVES AU CONCOURS </p>
                            </section>
                            <section class=" donnees-informations-relatives-concours " >
                                <p> Site de dépôt :  <span> {{ $concourslance->site_reception_dossier }} </span> </p>
                                <p> Type de recrutement :  <span> {{ $utilisateur->typerecrutement?$utilisateur->typerecrutement->libelle:"" }} </span> </p>
                                <p> Type de Concours : <span> {{ $postulation->typeconcours?$postulation->typeconcours->libelle:"" }} </span> </p>
                            </section>
                        </section>


                    </div>
                   

                </div>

            </div>
        </div>
    </body>
</html>
