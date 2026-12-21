/* Prebacivanje jezika BOS / ENG
   Tekst za oba jezika je u stranici (data-lang="bs" / data-lang="en"),
   a ovdje se samo bira koji se prikazuje i pamti izbor. */
(function () {
    var DOSTUPNI = ['bs', 'en'];

    function sacuvaj(jezik) {
        try { localStorage.setItem('jezik', jezik); } catch (e) {}
    }

    function procitaj() {
        var izUrl = new URLSearchParams(window.location.search).get('lang');
        if (DOSTUPNI.indexOf(izUrl) !== -1) return izUrl;
        try {
            var s = localStorage.getItem('jezik');
            if (DOSTUPNI.indexOf(s) !== -1) return s;
        } catch (e) {}
        return 'bs';
    }

    function postavi(jezik) {
        var html = document.documentElement;
        html.lang = jezik;

        var naslov = html.getAttribute('data-title-' + jezik);
        if (naslov) document.title = naslov;

        document.querySelectorAll('.lang-switch button').forEach(function (b) {
            b.setAttribute('aria-pressed', b.dataset.set === jezik ? 'true' : 'false');
        });
    }

    // Postavi jezik odmah (prije prikaza) da ne treperi
    postavi(procitaj());

    document.addEventListener('DOMContentLoaded', function () {
        postavi(document.documentElement.lang);
        document.querySelectorAll('.lang-switch button').forEach(function (b) {
            b.addEventListener('click', function () {
                postavi(b.dataset.set);
                sacuvaj(b.dataset.set);
            });
        });
    });
})();
