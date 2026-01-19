import Link from "next/link";

export const Header = () => (
  <header className="flex items-center justify-between border-b border-[#f0f4f2] dark:border-gray-800 px-6 lg:px-10 py-3 bg-white dark:bg-[#152e20]">
    <div className="flex items-center gap-4 text-text-main dark:text-white">
      <div className="size-8 flex items-center justify-center text-primary">
        <span className="material-symbols-outlined text-3xl">account_balance_wallet</span>
      </div>
      <h2 className="text-xl font-bold">BoraCredit</h2>
    </div>
    <div className="flex flex-1 justify-end gap-4 lg:gap-8 items-center">
      <nav className="hidden md:flex items-center gap-9">
        {['Loans', 'Wallet', 'Profile'].map((item) => (
          <Link key={item} className="text-sm font-medium hover:text-primary transition-colors" href={`/${item.toLowerCase()}`}>
            {item}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <button className="bg-primary/20 p-2 rounded-full text-primary">
          <span className="material-symbols-outlined text-xl">notifications</span>
        </button>
        <div 
          className="size-10 rounded-full ring-2 ring-primary/20 bg-cover bg-center" 
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDZ3YBFcsgXC3LWRtiQSc6ZsMXJj5b-igmVrPZANL2481TDiOFo_37vWmQg0cVH4Sh8EiR2IX_W_IMoc18o1NgF-M3lajnZhkCO5-wAhOaoQXCB-cwmE4ljzwg0O_JVNZji_fv0NtrgGH-kNoEO9ZKaAbwqiO4fSIlH5ts67I3UdvkJf_qD9wLhbNJxMys9S-LmdD52IxlcHhN5SmPR2VgRVmph6gmFax56xfyttyoh-3XbzTalpBG9NXTxfsgHINvRzVFy_ZkCazGT")' }}
        />
      </div>
    </div>
  </header>
);