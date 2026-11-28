# Telepítés

**Adatbázis nélkül:** töltsd fel a mappa tartalmát a tárhelyre. Az oldal a beépített bemutató adatokkal működik.

**Adatbázissal és adminnal (PHP 7.4+ és MySQL/MariaDB):**
1. A tárhely vezérlőpultján hozz létre egy üres adatbázist és egy felhasználót hozzá.
2. Töltsd fel az egész mappát a tárhelyre, a szerkezet változtatása nélkül.
3. Nyisd meg a `https://a-te-oldalad.hu/install.php` címet, add meg az adatbázis adatait és egy admin jelszót, majd nyomd meg a Telepítés gombot.
4. **Töröld az `install.php` fájlt a szerverről.**
5. Az admin felület: `https://a-te-oldalad.hu/admin/`. Itt kezeled a PC-ket, alkatrészeket (fotófeltöltéssel) és a javítási jegyeket.

Ha az `api/config.php` nem írható, a telepítő kiírja a tartalmát, azt kézzel kell bemásolni.
Az `.htaccess` fájlok Apache 2.4-re készültek, és védik az `api/config.php`-t és a `db` mappát. Más szerveren (pl. nginx) ezt külön kell beállítani.
Kézi alternatíva: `db/schema.sql` és `db/seed.sql` importálása phpMyAdminban, majd az `api/config.php` kitöltése.

Ha az adatbázist a 4. kör verziójával már létrehoztad, futtasd egyszer phpMyAdminban: `ALTER TABLE items ADD COLUMN descr TEXT NULL, ADD COLUMN specs TEXT NULL;`
