<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Réinitialisation mot de passe</title>

    <style>
        body { 
            font-family: 'Inter', sans-serif; 
            background:#f5f7fa;padding:30px;width:100%
        }
        body table{
            width:100%;
        }
        .text-xl{font-size:1.25rem;line-height:1.75rem}
        .mt-2{margin-top:16px}
        .text-lg{font-size:1.10rem;line-height:1.25rem;font-weight: normal;color:#000000}
        .titre-email{
            font-size:1.4rem;font-weight:800;color:#000000
        }
        .mb-4{margin-bottom:20px}
        .mb-2{margin-bottom:16px}
    </style>
</head>
<body class="container" >

    <table cellspacing="0" cellpadding="0">
        <tr>
            <td class="center">

                <table style="background:#ffffff;border-radius:8px;padding:30px">
                    <tr>
                        <td>

                            <h2 class="titre-email mb-4" >Bonjour {{ $user->nom." ".$user->prenoms }},</h2>

                            <p class=" text-lg mb-2" >
                                Vous avez demandé la réinitialisation de votre mot de passe.
                            </p>

                            <p class=" text-lg mb-2" >
                                Cliquez sur le bouton ci-dessous pour définir un nouveau mot de passe :
                            </p>

                            <p class style="text-align:center;margin:30px 0">
                                <a href="{{ $url }}"
                                   style="background:#2563eb;color:#fff;
                                          padding:12px 25px;
                                          text-decoration:none;
                                          border-radius:6px;
                                          display:inline-block">
                                    Réinitialiser mon mot de passe
                                </a>
                            </p>

                            <p>
                                Ce lien expirera dans <strong>{{ $expire }} minutes</strong>.
                            </p>

                            <p style="color:#666;font-size:14px">
                                Si vous n’êtes pas à l’origine de cette demande,
                                ignorez simplement cet email.
                            </p>

                            <hr>

                        </td>
                    </tr>
                </table>

            </td>
        </tr>
    </table>

</body>
</html>
