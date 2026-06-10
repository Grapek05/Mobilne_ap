# Dokumentacja Aplikacji Mobilnej (opp-lab)

## 1. Wstęp
Aplikacja została zbudowana przy użyciu technologii **React Native** oraz platformy **Expo**. Do pisania kodu wykorzystano **TypeScript**, co zapewnia bezpieczeństwo typów (Type Safety) oraz lepszą czytelność i organizację projektu. 

Głównym celem aplikacji jest zarządzanie lokalnymi wydarzeniami oraz integracja z zewnętrznym interfejsem API w celu pobierania i wyświetlania danych (postów, użytkowników, zadań).

## 2. Architektura i Nawigacja
Aplikacja wykorzystuje bibliotekę **React Navigation** (konkretnie moduł Native Stack) do zarządzania przejściami pomiędzy ekranami. Główne ekrany (Screens) w aplikacji to:

* **HomeScreen (Start):** Główny panel nawigacyjny. Wyświetla listę lokalnych wydarzeń oraz pozwala na nawigację do sekcji użytkowników, zadań oraz postów. Z tego miejsca można również przejść do widoku dodawania nowego wydarzenia.
* **DetailsScreen:** Wyświetla szczegóły wybranego wydarzenia lokalnego.
* **AddEventScreen:** Formularz umożliwiający dodanie nowego wydarzenia do lokalnej listy.
* **UsersScreen (Użytkownicy):** Lista użytkowników pobrana z zewnętrznego API.
* **TodosScreen (Zadania):** Lista zadań (To-Do) pobrana z API, z graficznym podziałem na zadania wykonane i niewykonane.
* **ApiPostsScreen (Posty):** Lista postów pobrana z API, ograniczona do 10 pierwszych wyników.
* **ApiPostDetailsScreen:** Widok szczegółowy pojedynczego postu (tytuł i treść).

## 3. Struktura Projektu
Kod źródłowy został podzielony na logiczne katalogi:
* `/screens` - Komponenty pełniące rolę głównych ekranów (widoków) w aplikacji.
* `/components` - Mniejsze, reużywalne elementy interfejsu (np. pojedynczy element listy `ListItem`, `ApiPostItem`).
* `/hooks` - Niestandardowe hooki React (m.in. `useFetch.ts`), które abstrahują i ułatwiają współdzielenie logiki, takiej jak pobieranie danych.
* `/types` - Definicje interfejsów TypeScript (struktury danych takie jak `User`, `Post`, `Todo`, `Event`), zapewniające rygor typowania.
* `/data` - Statyczne, początkowe dane lokalne aplikacji (np. testowa lista wydarzeń).

## 4. Zarządzanie Danymi i Baza Danych

Aplikacja opiera się na dwóch podejściach do zarządzania danymi:

### A. Stan Lokalny (Local State)
Moduł "Wydarzeń" działa w oparciu o lokalny stan aplikacji za pomocą wbudowanego w React hooka `useState`. Dane początkowe są wczytywane z pliku statycznego, a nowo dodane wydarzenia są przechowywane w pamięci RAM urządzenia przez czas trwania sesji aplikacji. Po wyłączeniu aplikacji lista wraca do stanu początkowego (dane nie są zapisywane w pamięci trwałej).

### B. Komunikacja z zewnętrznym API (Baza Danych)
Aplikacja nie posiada własnego, dedykowanego serwera z klasyczną bazą danych (np. SQL/NoSQL). Zamiast tego, dla celów edukacyjnych i demonstracyjnych, integruje się z publicznym REST API o nazwie **JSONPlaceholder**. Pełni ono rolę zdalnej bazy danych obsługującej żądania HTTP GET dla:
* **Użytkowników (`/users`):** Pobieranie danych profilowych (imię, alias, adres email).
* **Zadań (`/todos`):** Pobieranie list zadań wraz ze statusem ich ukończenia.
* **Postów (`/posts`):** Pobieranie tytułów i treści wpisów.

### C. Zunifikowane Pobieranie Danych (`useFetch`)
Komunikacja z API została ustandaryzowana poprzez stworzenie generycznego hooka `useFetch`. Znacząco usprawnia on działanie aplikacji, automatyzując:
* Zarządzanie stanem ładowania (`isLoading`), co pozwala na wyświetlanie kręcącego się kółka ładowania (Activity Indicator) do momentu otrzymania danych.
* Obsługę błędów sieciowych (`error`) w bloku *try-catch*, wyświetlając przyjazny komunikat dla użytkownika w razie braku połączenia internetowego, chroniąc aplikację przed wyłączeniem się (crash).
* Dekodowanie odpowiedzi z formatu JSON do bezpiecznych typów w TypeScript.
