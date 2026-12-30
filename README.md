# MyCloset – Your Digital Wardrobe

## Opis projekta

MyCloset je responzivna web aplikacija namenjena organizovanju
lične garderobe i kreiranju odevnih kombinacija.

Ideja projekta je da korisnicima omogući jednostavan pregled
odeće koju poseduju, lakše planiranje odevnih kombinacija
i bolju organizaciju garderobe na jednom mestu.

## Funkcionalnosti aplikacije

- Registracija i prijava korisnika
- Odjava korisnika
- Resetovanje lozinke
- Dodavanje novih komada odeće
- Dodavanje fotografija odeće
- Pregled garderobe
- Izmena i brisanje komada odeće
- Pretraga i filtriranje prema kategorijama
- Kreiranje, pregled i brisanje odevnih kombinacija
- Trajno čuvanje podataka u bazi
- Responzivan dizajn

## Korišćene tehnologije

- React
- TypeScript
- Vite
- Tailwind CSS
- TanStack Router
- Supabase
- Lovable
- GitHub

## Supabase integracija

Aplikacija je povezana sa eksternim Supabase projektom.

Supabase se koristi za:

- Authentication – registraciju i prijavu korisnika
- Database – čuvanje podataka o garderobi i kombinacijama
- Storage – čuvanje fotografija odeće
- Row Level Security (RLS) – zaštitu korisničkih podataka

Baza podataka sadrži tri tabele:

- wardrobe_items
- outfits
- outfit_items

Fotografije se čuvaju u privatnom storage bucket-u
pod nazivom clothing-images.

Pravila pristupa su podešena tako da korisnici mogu
pristupati samo sopstvenim podacima.

## Dizajn aplikacije

Dizajn aplikacije je minimalistički i elegantan,
sa neutralnim bojama, jednostavnom navigacijom
i preglednim prikazom sadržaja.

Aplikacija je prilagođena desktop računarima,
tabletima i mobilnim telefonima.

## Korišćenje AI alata

Prilikom izrade projekta korišćeni su sledeći AI alati:

- Lovable – generisanje aplikacije, dizajna i funkcionalnosti
- ChatGPT – pomoć pri definisanju zahteva, pisanju promptova,
  povezivanju Supabase-a, testiranju i dokumentovanju projekta

Aplikacija je nakon generisanja testirana, a funkcionalnosti
su proverene kroz korisnički interfejs i Supabase Dashboard.

## Pokretanje projekta

Za lokalno pokretanje projekta potrebno je imati
instaliran Node.js i npm.

Instalacija zavisnosti:

npm install

Pokretanje aplikacije:

npm run dev

Za lokalni rad potrebno je podesiti odgovarajuće
Supabase environment varijable.

## Linkovi

Objavljena aplikacija:
https://mycloset-outfit-curator.lovable.app

GitHub repozitorijum:
https://github.com/jeremickristina539-ship-it/mycloset-outfit-curator

## Autor

Kristina Jeremic

ITAcademy, 2026.