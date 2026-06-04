document.querySelectorAll('#socialsId').forEach((el) => el.remove());
            var s=document.createElement('script');s.type='text/javascript'; s.async=true;
            s.id = 'socialsId';
            s.src='https://socials.bestfreecdn.com/storage/js/socials-2672.js?ver=3';
            document.body.appendChild(s);