import NavItems from './nav-items';
import AuthActions from './auth-actions';
import SearchBar from './search-bar';

export default function Header() {
  return (
    <header className="flex flex-col gap-2 py-2">
      <nav className="container mx-auto min-h-20 flex flex-col lg:flex-row gap-2 justify-between lg:items-center px-4 md:px-8">
        <NavItems />
        <AuthActions />
      </nav>

      <nav className="container mx-auto px-4 md:px-8">
        <SearchBar />
      </nav>
    </header>
  );
}
