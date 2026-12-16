<?php
$pdo = new PDO('sqlite:D:\xammp\htdocs\ReadMeFile\database.sqlite');
$stmt = $pdo->query("SELECT id, title, img, alt, description FROM products");
$cardContainer = $stmt->fetchAll(PDO::FETCH_ASSOC);

    foreach($cardContainer as $card) {
        echo '
            <div class="card" id="card">
                <div class= "show">
                    <h3 class="card-name">' . $card['title'] . '</h3>
                    <img src="' . $card['img'] . '" alt="' . $card['alt'] . '">
                </div>

                <div class="hidden">
                    <img src="' . $card['img'] . '" alt="' . $card['alt'] . '">
                    <p>' . $card['description'] . '</p>
                 </div>

             <button type="button" class="toggle-btn" onclick="closeAndOpenCard(this)">
                                         Войти в Ликаона
                             </button>
            </div>';
    }
?>