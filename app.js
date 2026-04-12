const LOGIN_TEMPLATE = `
    <main class="flex-grow flex items-center justify-center p-6 md:p-12 min-h-screen">
      <div class="grid grid-cols-1 lg:grid-cols-2 max-w-6xl w-full bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden min-h-[700px]">
        <div class="hidden lg:block relative group overflow-hidden">
          <img class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3ZQjr-uDERXFsB1zpPwjvdIH2xbjnI8kUQZHkdaarZ5r7iC-2vDAmVs2AxdIQrdQX60NA8-4pH05pn1RkgDuWyff4Hk4Mj7aGUZG3q9VXFqFA7ME-8xrhaXlVHILl-BxDbSMSdeR7GdMpufOLN9p00vUJZaGusn1fQKto3lLcX-d-UMsSsu0Wvv4DanhhVl3woEkV-29uCOliZ0NWpqOObANxNqRJ573T9NFoxBatxJDFopS0zYjzcJGT7KOeFXef5HYG45GdDO3d"/>
          <div class="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
          <div class="absolute bottom-12 left-12 right-12 z-10">
            <p class="text-on-primary text-xs font-label tracking-[0.2em] mb-4 uppercase">The Digital Curator</p>
            <h2 class="text-on-primary text-5xl font-headline font-extrabold tracking-tighter leading-none mb-6">Curating the <br/>Future of Commerce.</h2>
            <div class="w-16 h-1 bg-on-primary"></div>
          </div>
        </div>
        <div class="flex flex-col justify-center p-8 md:p-16 lg:p-20 bg-surface-container-lowest">
          <div class="mb-12"><span class="text-2xl font-black tracking-tighter text-primary uppercase font-headline">OGILVY RED</span></div>
          <div class="space-y-2 mb-10">
            <h1 class="text-3xl font-headline font-bold tracking-tight text-on-surface">Welcome back</h1>
            <p class="text-secondary text-sm">Please enter your details to access your experience.</p>
          </div>
          <form class="space-y-6" onsubmit="event.preventDefault(); navigate('home');">
            <div class="space-y-2">
              <label class="block text-xs font-bold tracking-widest text-secondary uppercase font-label">Username or Phone</label>
              <input class="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-primary transition-all" placeholder="e.g. david.ogilvy@brand.com" type="text"/>
            </div>
            <div class="space-y-2">
              <label class="block text-xs font-bold tracking-widest text-secondary uppercase font-label">Password</label>
              <div class="relative">
                <input class="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-primary transition-all" placeholder="••••••••" type="password"/>
                <button class="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400" type="button"><span class="material-symbols-outlined text-[20px]">visibility</span></button>
              </div>
            </div>
            <button class="w-full editorial-gradient text-on-primary font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-all" type="submit">Sign in to Account</button>
          </form>
          <div class="mt-12 pt-8 border-t border-surface-container-high text-center">
            <p class="text-secondary text-sm mb-4">Don't have an account yet?</p>
            <button onclick="navigate('signup')" class="w-full bg-surface-container-high text-on-surface font-bold py-4 rounded-xl active:scale-95 transition-all">Create an account</button>
          </div>
        </div>
      </div>
    </main>
`;

const SIGNUP_TEMPLATE = `
    <main class="flex-grow flex items-center justify-center px-4 py-12 min-h-screen">
      <div class="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-surface-container-lowest rounded-xl overflow-hidden shadow-2xl">
        <div class="hidden lg:block relative min-h-[600px]">
          <img class="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9j8EhD9OrqJNXRhVJiGIvaoFO3PjW_TkI_cVKNxzGtDu94VjR6W1C6DJGBF7uDqHxuqYH81WFZ77779wIEf3Jb2zgdUbKtGTk6lZZrFK_FMAEdrOgWKAuGsaZjHf-rH8VktljCECSLov8iT1Ajia4LMk7mZqJxqEhIwWD9a1DnEcvmdpOtPV2T5F1wZCwloTiIBe1xVWCdsLrbjkKcLUCz6I9mMPHiB3QcpSvrXNUQlpsSjHD2-kD0J7Kwg6cn2Db4SuHWlc6BVOp"/>
          <div class="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent flex flex-col justify-end p-12">
            <p class="text-surface font-headline text-3xl font-bold tracking-tight leading-tight">Curated Excellence.<br/>Exclusive Access.</p>
          </div>
        </div>
        <div class="p-8 lg:p-16 flex flex-col justify-center">
          <div class="mb-10">
            <span class="text-xs font-bold tracking-[0.2em] text-primary uppercase">Welcome</span>
            <h2 class="text-4xl font-black tracking-tighter text-on-surface mt-2">Create Account</h2>
          </div>
          <form class="space-y-6" onsubmit="event.preventDefault(); navigate('login');">
            <input class="w-full px-5 py-4 bg-surface-container-low border-none rounded-lg" placeholder="Full Name" type="text"/>
            <input class="w-full px-5 py-4 bg-surface-container-low border-none rounded-lg" placeholder="Email Address" type="email"/>
            <input class="w-full px-5 py-4 bg-surface-container-low border-none rounded-lg" placeholder="Phone Number" type="tel"/>
            <input class="w-full px-5 py-4 bg-surface-container-low border-none rounded-lg" placeholder="Password" type="password"/>
            <button class="w-full py-5 editorial-gradient text-surface font-bold rounded-xl shadow-lg active:scale-95 transition-all" type="submit">Complete Registration</button>
            <div class="flex items-center justify-center gap-2 mt-8 pt-6 border-t border-surface-container-highest">
              <p class="text-secondary text-sm">Already a member?</p>
              <button onclick="navigate('login')" class="text-primary font-bold text-sm hover:underline">Login</button>
            </div>
          </form>
        </div>
      </div>
    </main>
`;

const RECHARGE_TEMPLATE = `
    <header class="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-surface-container-high">
      <div class="flex items-center justify-between px-4 h-16 w-full">
        <div class="flex items-center gap-4">
          <button onclick="navigate('mine')" class="p-2 rounded-full hover:bg-zinc-100 transition-colors"><span class="material-symbols-outlined text-zinc-900">arrow_back</span></button>
          <h1 class="font-headline font-semibold text-zinc-900 text-lg">Recharge</h1>
        </div>
      </div>
    </header>
    <main class="flex-grow pt-24 pb-32 px-6 max-w-lg mx-auto w-full">
      <section class="mb-10 text-center">
        <p class="text-secondary text-sm font-medium uppercase mb-2">Secure Transfer</p>
        <h2 class="font-headline font-extrabold text-3xl text-on-surface tracking-tighter">Deposit USDT</h2>
      </section>
      <div class="bg-surface-container-low rounded-xl p-5 flex items-center justify-between mb-8 border border-outline-variant/10">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-primary-container/10 rounded-full flex items-center justify-center"><span class="material-symbols-outlined text-primary">currency_exchange</span></div>
          <div><span class="font-headline font-bold text-on-surface">TRC-USDT</span><p class="text-secondary text-xs">Tron Network (TRC20)</p></div>
        </div>
        <div class="bg-primary rounded-full p-1"><span class="material-symbols-outlined text-white text-base">check</span></div>
      </div>
      <div class="bg-surface-container-lowest rounded-xl p-8 mb-8 shadow-xl flex flex-col items-center">
        <h3 class="font-headline font-semibold text-on-surface mb-6">Recharge address</h3>
        <div class="bg-white p-4 rounded-xl shadow-inner mb-6">
          <img class="w-48 h-48 mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSd7yXTAclTj2PU03XYSN94sZ9Lgzgj-RWGRUTNNuSafZi1Td2JvIzfSQYuNk2-CENrSYWc5_HxjH77eP18PwF19oVyUv0l1SN0LE-fuD5tjxjXkXjX_hUFWFveIopwiHiAbzTdMflnGASbHmpkkQb3WbIRBbt25gBaoDLN6r8KifW132vkonV44ZoFL5Fh8vd4IG9J0DuFKSZixoz36EbqSwxyVm4fBFyMDHOLfYUPipCzAYKjemAvwjpcOYOgqu8guOrtoccKTwk"/>
        </div>
        <div class="w-full bg-surface-container-low rounded-lg p-4 flex items-center justify-between gap-3">
          <p id="recharge-address" class="font-mono text-sm text-secondary truncate">TLK42dkrCcpChpCtRv8Cr3TGWCT2Fdb4V9</p>
          <button id="copy-address-btn" class="bg-primary text-white font-bold text-xs px-4 py-2 rounded-lg active:scale-95 transition-all">Copy</button>
        </div>
      </div>
    </main>
    <div class="fixed bottom-0 left-0 w-full p-6 bg-white/80 backdrop-blur-md z-50">
      <div class="max-w-lg mx-auto">
        <button class="editorial-gradient w-full py-5 rounded-xl font-headline font-bold text-white shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">
          <span>Submit recharge</span><span class="material-symbols-outlined text-lg">send</span>
        </button>
      </div>
    </div>`;

const HOME_TEMPLATE = `
    <nav class="w-full top-0 sticky z-50 bg-[#f9f9f9] dark:bg-[#1a1c1c]">
      <div class="flex justify-between items-center px-6 py-4 w-full">
        <div class="flex items-center gap-2">
          <span class="material-symbols-outlined text-[#b90014] dark:text-[#e31b23] text-2xl">smart_toy</span>
          <span class="text-xl font-black text-[#b90014] dark:text-[#e31b23] uppercase tracking-tighter">Ogilvy</span>
        </div>
        <div class="flex items-center gap-4">
          <span class="material-symbols-outlined text-[#5e5e5e] text-2xl">account_circle</span>
        </div>
      </div>
      <div class="bg-[#e8e8e8] dark:bg-[#2d2d2d] h-[1px] w-full"></div>
    </nav>
    <main class="max-w-md mx-auto px-4 space-y-8 mt-4">
      <!-- Hero Banner -->
      <section class="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary to-primary-container h-48 flex items-center p-8 shadow-sm">
        <div class="relative z-10 w-2/3">
          <p class="font-label text-xs tracking-[0.2em] text-on-primary-container mb-2 font-bold uppercase">Limited Time</p>
          <h2 class="text-3xl font-black tracking-tighter text-on-primary leading-none mb-2">BLACK FRIDAY</h2>
          <div class="flex items-baseline gap-1">
            <span class="text-lg font-bold text-on-primary">Up to</span>
            <span class="text-5xl font-black text-on-primary">54%</span>
            <span class="text-lg font-bold text-on-primary">off</span>
          </div>
        </div>
        <div class="absolute right-0 top-0 h-full w-1/2">
          <img alt="Fashion Banner" class="w-full h-full object-cover mix-blend-overlay opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl_pFkYVVU-XsyUU5N47KaJXyrri25EQZ-SE09ALPWxr0FiSRVvft7r1xxWLlLiVhSKUBSZDcrwn3efXIlxFXENmLQa7Ju_eaQryny9cKB1dtXR38Xvy5MHA1Iw0duj5hh68Qql6010WNBIipbbr91gqhimyJbpYEDqpDe5_rfvi6r6Y03W6W87fJ6tdaReZhEc3n6YSYUOYLkiaagDr-APxaEviBlxBf6TRcsoHHPs8rial1rRUn9w98igCgfxT8LTTshSTGPOTmp"/>
        </div>
      </section>
      <!-- Category Navigation -->
      <section class="grid grid-cols-4 gap-4">
        <div class="flex flex-col items-center gap-2">
          <div class="w-14 h-14 bg-surface-container-low rounded-xl flex items-center justify-center hover:bg-surface-container transition-colors">
            <span class="material-symbols-outlined text-primary text-2xl">restaurant</span>
          </div>
          <span class="text-[10px] font-bold tracking-wider text-secondary uppercase">Restaurant</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <div class="w-14 h-14 bg-surface-container-low rounded-xl flex items-center justify-center hover:bg-surface-container transition-colors">
            <span class="material-symbols-outlined text-primary text-2xl">shopping_bag</span>
          </div>
          <span class="text-[10px] font-bold tracking-wider text-secondary uppercase">Goods</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <div class="w-14 h-14 bg-surface-container-low rounded-xl flex items-center justify-center hover:bg-surface-container transition-colors">
            <span class="material-symbols-outlined text-primary text-2xl">airplane_ticket</span>
          </div>
          <span class="text-[10px] font-bold tracking-wider text-secondary uppercase">Plane ticket</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <div class="w-14 h-14 bg-surface-container-low rounded-xl flex items-center justify-center hover:bg-surface-container transition-colors">
            <span class="material-symbols-outlined text-primary text-2xl">diamond</span>
          </div>
          <span class="text-[10px] font-bold tracking-wider text-secondary uppercase">Luxury goods</span>
        </div>
      </section>
      <!-- System Notice -->
      <section class="bg-surface-container-high rounded-full px-6 py-2 flex items-center gap-3">
        <span class="material-symbols-outlined text-secondary text-sm">notifications</span>
        <span class="text-xs font-medium text-secondary">No data</span>
      </section>
      <!-- Brand Recommendation -->
      <section>
        <div class="flex justify-between items-baseline mb-4">
          <h3 class="text-sm font-bold tracking-tight text-on-surface">Brand recommendation</h3>
          <span class="text-[10px] font-bold text-primary uppercase tracking-widest">See all</span>
        </div>
        <div class="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          <div class="flex-shrink-0 w-32 h-40 rounded-xl bg-[#006241] p-4 flex flex-col justify-between relative overflow-hidden group">
            <img class="absolute inset-0 w-full h-full object-cover opacity-20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1Bh-hoheqGOTfQ6e6ShShutHQtu3df36hMilrI_F2pTgPclmN-mSTkQT96dyR-kKmUPMQG9oER9ELFshbQhZocRF8UWzT8UTVwlm1ZjWr12HoC-YH0kk9DMYIx9ukwqKZ5Jl2m6NsSis_Z_yx4FMLS37dT-Pq1K--Z_xFEgg54t-gloK-3QRQZ1-aguTdEyuzRJR1jlKW87i3ZD9_I7CkuFSObb8N5Xyg6TfMnGD3LI_x2sK7eYJb01Bqi9M_XWg91p7dozShOfAE"/>
            <div class="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
              <span class="material-symbols-outlined text-[#006241]">coffee</span>
            </div>
            <span class="relative z-10 text-white font-bold text-xs uppercase tracking-widest">Starbucks</span>
          </div>
          <div class="flex-shrink-0 w-32 h-40 rounded-xl bg-[#b90014] p-4 flex flex-col justify-between relative overflow-hidden group">
            <img class="absolute inset-0 w-full h-full object-cover opacity-20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDq9ZrVF_WCeWrJagGO78XTrz7OG7WiNAbln1WPcwJuKQjW60TFb4mSIHj9aF3zeGpNzzGVW6e-5Oej6JSHEjKCkZe-cLI3TXyYGWQULgCn2QVharLUe7XQ1Q-ZmmkyZvli9nca5wI2CIVHt4B7Np5b3maT4VyZ8CIS1BQxrHlE9252KJyyw1jJgxDXrQDb5MiiK-VHNU27J8Oqo-bdysarQk15Tk5p7Bl0PVK7CfArGZlGcZWM76BDahccj8pT1BpWbhCTtHhVo3QA"/>
            <div class="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
              <span class="material-symbols-outlined text-primary">restaurant_menu</span>
            </div>
            <span class="relative z-10 text-white font-bold text-xs uppercase tracking-widest leading-tight">The Michelin Guide</span>
          </div>
          <div class="flex-shrink-0 w-32 h-40 rounded-xl bg-[#2b2b2b] p-4 flex flex-col justify-between relative overflow-hidden group">
            <img class="absolute inset-0 w-full h-full object-cover opacity-20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhiOFbxALbRJx0oXUYMmiBw7KuOuc5cpXqPb45idjzY_MMMjANz6dALKjb5UVuVcsz_2Vao7sQgQsA3TW_FtpEeWcBi3WNB5t1LaZgntkyRv9eZfKdUoNwvHy2orQaXAdFNTUlfw6Dg5NNb4R3HdF1y_HEqAXD2OseXk9-gnFpRtGb4g-_OzJGnHrcX5bkTUYUTxFQf5Wa0EpNVnF3Guo4MxVBwuQ5ETssD_7470wjRNJJYdY2r5XChbtEjxMM_g0D_P5wd_Xvx_QN"/>
            <div class="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
              <span class="material-symbols-outlined text-[#2b2b2b]">shopping_bag</span>
            </div>
            <span class="relative z-10 text-white font-bold text-xs uppercase tracking-widest">Louis Vuitton</span>
          </div>
        </div>
      </section>
      <!-- Popular Venues -->
      <section>
        <div class="flex justify-between items-baseline mb-4">
          <h3 class="text-sm font-bold tracking-tight text-on-surface">Popular Venues</h3>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm">
            <div class="h-32 relative">
              <img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV-0ikxiidsgS1zyLteotUPpZfZuKzLytPkKrYwRG4YELYdWN-zfEhiJOLyjo7dEguFE6btyYwB9mpVbgPwWluUK2fOZXHtAlOq5pTqFoxpBL3hSuZTiepqaXZ5yIsKka1XRbj2rThd71CPw1ALbnDZrb7RrN3In1sHaLEwoxH-Oi2ja5jG3YVhwu3CtkYyDthknSXFjNh64R2JQFzGBXyyWGouQxOh36WNGLW5UzcOstPof2KXvLLSpT9CF577yVCLQVY4e8mmkkZ"/>
            </div>
            <div class="p-3">
              <h4 class="text-xs font-bold text-on-surface">Volkonskiy</h4>
              <p class="text-[10px] text-secondary mt-1">European Bakery</p>
            </div>
          </div>
          <div class="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm">
            <div class="h-32 relative">
              <img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiRmy8u8-QWIIPREnIEPIDiGDwLRnRFhwy0PrBikjN-kwoa1-Hqu3X3VaXeHbAFUz5SlKue9KoLOsDcGRAt-H5fPlFS8GWwUEeE4zqYbcTumPPC7TftIa3lxYsQdt7gYkrQYadCJUfLxsAshjD6NOySVvUdayT7zQLvKYOwfG0l4oDYBwL9vmJcxdN0MZ3z8ZGM8BQSY6-cfN2KIc6FngtmehAg65sroyzt-1x0DxnQBV86SoKRO9nkQRCT51HYO0eQl1hlSh5rW0e"/>
            </div>
            <div class="p-3">
              <h4 class="text-xs font-bold text-on-surface">The Kavyarnya</h4>
              <p class="text-[10px] text-secondary mt-1">Specialty Coffee</p>
            </div>
          </div>
        </div>
      </section>
      <!-- Sign-In Promotion -->
      <section class="bg-surface-container-lowest rounded-xl p-6 shadow-[0_4px_24px_rgba(26,28,28,0.04)] flex items-center justify-between">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center">
            <span class="material-symbols-outlined text-primary text-2xl" style="font-variation-settings: 'FILL' 1">card_giftcard</span>
          </div>
          <div>
            <h4 class="text-sm font-bold text-on-surface">Continuous sign-in</h4>
            <p class="text-[10px] text-secondary mt-0.5 tracking-wide uppercase">Rewards are waiting</p>
          </div>
        </div>
        <button class="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest active:scale-95 transition-transform">Sign-in</button>
      </section>
    </main>
`;

const GRAB_ORDERS_TEMPLATE = `
    <header class="fixed top-0 w-full z-50 bg-[#f9f9f9]/85 dark:bg-zinc-950/85 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.04)] h-16 flex justify-between items-center px-6">
      <div class="flex items-center gap-4">
        <button class="material-symbols-outlined text-[#5e5e5e] hover:bg-[#e8e8e8] transition-colors p-2 rounded-full active:scale-95 duration-200">menu</button>
        <h1 class="text-xl font-bold tracking-tighter text-[#1a1c1c] dark:text-[#f9f9f9] font-['Inter']">Grab</h1>
      </div>
      <div class="flex items-center gap-2">
        <button class="material-symbols-outlined text-[#5e5e5e] hover:bg-[#e8e8e8] transition-colors p-2 rounded-full active:scale-95 duration-200">shopping_bag</button>
      </div>
    </header>
    <main class="pt-20 px-6 max-w-2xl mx-auto">
      <section class="py-6">
        <h2 class="text-3xl font-extrabold tracking-tight text-on-surface mb-2">Grab orders</h2>
        <p class="text-secondary text-sm font-medium">Select a category to start earning commissions through high-priority task matching.</p>
      </section>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8">
        <div class="group relative overflow-hidden rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 p-6 shadow-lg shadow-orange-200/50 active:scale-95 transition-transform cursor-pointer">
          <div class="flex flex-col h-full justify-between relative z-10">
            <div>
              <h3 class="text-2xl font-extrabold text-white tracking-tight mb-1">Restaurant</h3>
              <div class="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">Commission 0.3~0.4</div>
            </div>
            <div class="mt-12 flex justify-between items-end">
              <div>
                <p class="text-white/80 text-xs font-semibold uppercase tracking-wider">Orders Available</p>
                <p class="text-4xl font-black text-white">60</p>
              </div>
              <div class="bg-white/90 p-2 rounded-lg text-orange-600">
                <span class="material-symbols-outlined font-bold">restaurant</span>
              </div>
            </div>
          </div>
          <div class="absolute -right-4 -top-4 opacity-30 group-hover:opacity-50 transition-opacity">
            <img alt="Restaurant Illustration" class="w-32 h-32 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYICLVcpqSaO_NNy-6i63Jawzy_ZS1BIUIehBgDYOufyqadI0CyaTtqlaVr0qlmIiKganHIMFCHWWfoAZd6osMQfG5DucS8isscMmhilvougBwfntao-wCt3SOs73AtUWl2rer_dS-8WEbtRhxdY7HVJ8H2x8et6FYKId3kvsSRBZ2yrGyOs31CsyYtkoUgs0KC0h-L-DfeScx3V89GhHMhRQWvUqAtkxhQROcuwlG9r_ALvrkNkfplkNVVWNc_8iC0QD7lV3OuUOH"/>
          </div>
        </div>
        <div class="group relative overflow-hidden rounded-xl bg-gradient-to-br from-rose-400 to-coral-500 p-6 shadow-lg shadow-rose-200/50 active:scale-95 transition-transform cursor-pointer">
          <div class="flex flex-col h-full justify-between relative z-10">
            <div>
              <h3 class="text-2xl font-extrabold text-white tracking-tight mb-1">Goods</h3>
              <div class="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">Commission 0.5~0.6</div>
            </div>
            <div class="mt-12 flex justify-between items-end">
              <div>
                <p class="text-white/80 text-xs font-semibold uppercase tracking-wider">Orders Available</p>
                <p class="text-4xl font-black text-white">65</p>
              </div>
              <div class="bg-white/90 p-2 rounded-lg text-rose-600">
                <span class="material-symbols-outlined font-bold">shopping_basket</span>
              </div>
            </div>
          </div>
          <div class="absolute -right-4 -top-4 opacity-30 group-hover:opacity-50 transition-opacity">
            <img alt="Goods Illustration" class="w-32 h-32 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZR9sgs28YfoHvPLKigqM2UUqucTQSLTlLC-iWItXWNniDpZdEweD6ZiAEGdIlWYg75u5pS_TUrmQmME6F-HPYDUXfoIv-wESHYyVJNPtRR5hfCQSPGYoTaWjDBlZ7A9RKqgzIngty45JGveazWEoBZ0A0zHiquPSM5besEhhS8KBMFEBEcNFDoJcEh7-xXa9MK6DdymSfNAuJY1kJkUNqqqbrKXsyx7_0bcz-txNI4tsd5DwXNr5JceXEectxV82Pgxgy6-3LLcwV"/>
          </div>
        </div>
        <div class="group relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 p-6 shadow-lg shadow-blue-200/50 active:scale-95 transition-transform cursor-pointer">
          <div class="flex flex-col h-full justify-between relative z-10">
            <div>
              <h3 class="text-2xl font-extrabold text-white tracking-tight mb-1">Plane ticket</h3>
              <div class="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">Commission 0.8~1</div>
            </div>
            <div class="mt-12 flex justify-between items-end">
              <div>
                <p class="text-white/80 text-xs font-semibold uppercase tracking-wider">Orders Available</p>
                <p class="text-4xl font-black text-white">70</p>
              </div>
              <div class="bg-white/90 p-2 rounded-lg text-blue-600">
                <span class="material-symbols-outlined font-bold">flight_takeoff</span>
              </div>
            </div>
          </div>
          <div class="absolute -right-4 -top-4 opacity-30 group-hover:opacity-50 transition-opacity">
            <img alt="Plane Ticket Illustration" class="w-32 h-32 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqY0Rq23-cNhxJYBgk_gSZFN44biGBo-tJXaC43cgZxCQCarHKJqOzDCiSCk2sFazOqEcNJomtNjHtOaOwOKHnmQqRW4tgRhh37hXpdtOoyq8-eyqz6KSvndFU4l0Uheg-sFSjnUUDv06QUbCj-JArXaso34hpfJHjHeiVlJi10AQIXmgKBa1j72Mpat7tE390ezZyTQdVVxKNVSDuyw6L687bGXq8bABEcbcnWLqei9mNZfybRctHRlHIRMylfm4E-dIFgxjcDoun"/>
          </div>
        </div>
        <div class="group relative overflow-hidden rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-700 p-6 shadow-lg shadow-fuchsia-200/50 active:scale-95 transition-transform cursor-pointer">
          <div class="flex flex-col h-full justify-between relative z-10">
            <div>
              <h3 class="text-2xl font-extrabold text-white tracking-tight mb-1">Luxury goods</h3>
              <div class="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">Commission 1.2~1.5</div>
            </div>
            <div class="mt-12 flex justify-between items-end">
              <div>
                <p class="text-white/80 text-xs font-semibold uppercase tracking-wider">Orders Available</p>
                <p class="text-4xl font-black text-white">80</p>
              </div>
              <div class="bg-white/90 p-2 rounded-lg text-fuchsia-600">
                <span class="material-symbols-outlined font-bold">diamond</span>
              </div>
            </div>
          </div>
          <div class="absolute -right-4 -top-4 opacity-30 group-hover:opacity-50 transition-opacity">
            <img alt="Luxury Goods Illustration" class="w-32 h-32 object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2BLWj1T7TRr9xBWvvYTI4ql15sUyw_QUfPV7S4nwNtsnUORMP67OBUI8bYTczWg9dE4bKQCvXnAu3SagDsN3MLJ6R46ldz-ckBlBYF4FiwqTpWXgQq6ysNyamyf9LSRX-43x2XHiqAatWPr9yXLIauSo1I_VNKF3euKgS_ZfrqHY601ppgq-5FB1ugLMGYuVLgaaZDAmHA1lOE9WouCKYbbua_izynOkyPm1TynroAU6fY0CBeVX33ahutVbpsscsqQyFJ3-6ZY67"/>
          </div>
        </div>
      </div>
      <section class="mt-8 p-6 bg-surface-container-low rounded-xl">
        <h4 class="text-sm font-bold uppercase tracking-widest text-secondary mb-4">Earnings Protocol</h4>
        <ul class="space-y-4">
          <li class="flex items-start gap-4">
            <div class="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-white text-sm">trending_up</span>
            </div>
            <div>
              <p class="text-sm font-bold text-on-surface">Dynamic Commissions</p>
              <p class="text-xs text-secondary">Rates fluctuate based on order urgency and global demand spikes.</p>
            </div>
          </li>
          <li class="flex items-start gap-4">
            <div class="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-secondary text-sm">verified_user</span>
            </div>
            <div>
              <p class="text-sm font-bold text-on-surface">Secured Processing</p>
              <p class="text-xs text-secondary">All transactions are anchored through Grab's internal credit protection.</p>
            </div>
          </li>
        </ul>
      </section>
    </main>
`;

const MINE_TEMPLATE = `
    <header class="bg-[#f9f9f9] dark:bg-neutral-900 sticky top-0 z-50 flex justify-between items-center px-6 py-4 w-full">
      <div class="flex items-center gap-4">
        <span class="material-symbols-outlined text-[#5e5e5e] dark:text-neutral-400 cursor-pointer">arrow_back</span>
        <h1 class="font-['Inter'] font-semibold text-lg tracking-tight text-[#1a1c1c] dark:text-neutral-100">Mine</h1>
      </div>
      <div class="flex items-center gap-2">
        <span class="material-symbols-outlined text-[#5e5e5e] dark:text-neutral-400">settings</span>
      </div>
    </header>
    <main class="max-w-md mx-auto px-6 space-y-8">
      <!-- Header / Profile Section -->
      <section class="mt-4 flex flex-col items-center">
        <div class="relative mb-4">
          <div class="w-24 h-24 rounded-full border-4 border-surface-container-lowest shadow-xl overflow-hidden">
            <img alt="User Avatar" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtR5Yim-hq29-qw7zGWOzf9cS1XYrfBv6aOqgYWNU8sj4Otk6gPf1Wg_syIPQ9qkYX5sWBUUz-GjZQ-REaJhKqXZ-CZwIfQOl0RUAb8KrU1RtBMqMeCmGF3NuFbb6jRZr3F7VmfkJHeZcxyQrb9O0KBaq-y_L1Clx7DDh3Fv3QpLtapPCUfGcK8lP-iX8dMAbm4rjhmV1ByVqf8Hqgvwu7SoG7KSFA_UY1lZLKUudKpoJQhii3geIWTrMjolpNW4hf9matits3ptKy"/>
          </div>
          <div class="absolute bottom-0 right-0 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-surface">VIP0</div>
        </div>
        <div class="text-center space-y-1">
          <h2 class="text-on-surface font-bold text-xl tracking-tight">447787596645</h2>
          <div class="flex items-center justify-center gap-4 text-secondary text-sm">
            <div class="flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">qr_code</span>
              <span>Code: 8J9K2L</span>
            </div>
            <div class="flex items-center gap-1">
              <span class="material-symbols-outlined text-primary text-xs">verified_user</span>
              <span>Score: <span class="font-bold text-on-surface">100</span></span>
            </div>
          </div>
        </div>
      </section>
      <!-- Wallet / Balance Card -->
      <section class="bg-surface-container-lowest p-6 rounded-3xl shadow-sm space-y-6">
        <div class="flex flex-col items-center">
          <span class="text-secondary text-xs font-label tracking-widest uppercase mb-1">Available Balance</span>
          <span id="mine-balance" class="text-4xl font-extrabold tracking-tighter text-on-surface">$00.00</span>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <button class="editorial-gradient text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all">
            <span class="material-symbols-outlined text-sm">add_circle</span>
            Recharge
          </button>
          <button id="withdrawBtn" class="bg-surface-container-high text-on-surface font-bold py-4 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all">
            <span class="material-symbols-outlined text-sm">account_balance_wallet</span>
            Withdraw
          </button>
        </div>
      </section>
      <!-- Earnings Bento Grid -->
      <section class="grid grid-cols-2 gap-4">
        <div class="bg-surface-container-lowest p-5 rounded-3xl">
          <span class="text-secondary text-[11px] font-medium block mb-2">Today's commission</span>
          <span id="mine-today-comm" class="text-primary text-2xl font-bold tracking-tight">$43.93</span>
        </div>
        <div class="bg-surface-container-lowest p-5 rounded-3xl">
          <span class="text-secondary text-[11px] font-medium block mb-2">Total commission</span>
          <span id="mine-total-comm" class="text-on-surface text-2xl font-bold tracking-tight">$100.79</span>
        </div>
      </section>
      <!-- Invitation Link -->
      <section class="bg-surface-container-low p-5 rounded-3xl flex items-center justify-between border border-outline-variant/10">
        <div class="overflow-hidden mr-4">
          <p class="text-secondary text-[10px] font-label uppercase tracking-wider mb-1">Referral URL</p>
          <p class="text-on-surface text-sm font-medium truncate">ogilvy-global.com/invite/447787...</p>
        </div>
        <button class="bg-primary-container/10 text-primary px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap active:scale-90 transition-all">Copy Link</button>
      </section>
      <!-- Service Center (Menu Items) -->
      <section class="space-y-4">
        <h3 class="text-secondary text-[11px] font-label uppercase tracking-widest px-1">Service Center</h3>
        <div class="bg-surface-container-lowest rounded-3xl overflow-hidden">
          <div class="flex items-center justify-between p-5 hover:bg-surface transition-colors cursor-pointer group">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-primary">
                <span class="material-symbols-outlined">inventory_2</span>
              </div>
              <span class="font-semibold text-on-surface">Product introduction</span>
            </div>
            <span class="material-symbols-outlined text-secondary/30 group-hover:translate-x-1 transition-transform">chevron_right</span>
          </div>
          <div class="flex items-center justify-between p-5 hover:bg-surface transition-colors cursor-pointer group">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-primary">
                <span class="material-symbols-outlined">monetization_on</span>
              </div>
              <span class="font-semibold text-on-surface">Commission introduction</span>
            </div>
            <span class="material-symbols-outlined text-secondary/30 group-hover:translate-x-1 transition-transform">chevron_right</span>
          </div>
          <div class="flex items-center justify-between p-5 hover:bg-surface transition-colors cursor-pointer group">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-primary">
                <span class="material-symbols-outlined">lock</span>
              </div>
              <span class="font-semibold text-on-surface">Login password</span>
            </div>
            <span class="material-symbols-outlined text-secondary/30 group-hover:translate-x-1 transition-transform">chevron_right</span>
          </div>
          <div class="flex items-center justify-between p-5 hover:bg-surface transition-colors cursor-pointer group">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-primary">
                <span class="material-symbols-outlined">payments</span>
              </div>
              <span class="font-semibold text-on-surface">Payment password</span>
            </div>
            <span class="material-symbols-outlined text-secondary/30 group-hover:translate-x-1 transition-transform">chevron_right</span>
          </div>
          <div class="flex items-center justify-between p-5 hover:bg-surface transition-colors cursor-pointer group">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-primary">
                <span class="material-symbols-outlined">info</span>
              </div>
              <span class="font-semibold text-on-surface">About Us</span>
            </div>
            <span class="material-symbols-outlined text-secondary/30 group-hover:translate-x-1 transition-transform">chevron_right</span>
          </div>
        </div>
      </section>
      <!-- Logout CTA -->
      <button class="w-full py-4 text-primary font-bold text-sm tracking-wide uppercase">Sign out of account</button>
    </main>
`;

const TEAM_TEMPLATE = `
    <header class="bg-slate-50 dark:bg-zinc-950 docked full-width top-0 z-50 sticky">
      <div class="flex justify-between items-center w-full px-6 h-16">
        <div class="flex items-center gap-4">
          <button class="hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 transition-colors p-2 rounded-full Active: scale-95 transition-transform">
            <span class="material-symbols-outlined text-zinc-900 dark:text-zinc-50">menu</span>
          </button>
          <h1 class="font-['Inter'] font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-xl">Team</h1>
        </div>
        <div class="flex items-center gap-2">
          <button class="hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 transition-colors p-2 rounded-full Active: scale-95 transition-transform">
            <span class="material-symbols-outlined text-zinc-900 dark:text-zinc-50">notifications</span>
          </button>
        </div>
      </div>
    </header>
    <main class="max-w-xl mx-auto px-6 pt-6">
      <!-- Balance Section -->
      <section class="relative mb-10">
        <div class="bg-surface-container-lowest rounded-xl p-8 shadow-[0_24px_40px_rgba(26,28,28,0.04)] relative overflow-hidden">
          <div class="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
          <div class="relative z-10 flex flex-col items-center">
            <span class="text-secondary font-medium text-sm tracking-wider uppercase mb-2">Team Balance</span>
            <div class="flex items-baseline gap-1 mb-6">
              <span class="text-primary font-bold text-lg">$</span>
              <span id="team-balance" class="text-on-surface font-extrabold text-5xl tracking-tighter">244.79</span>
            </div>
            <div class="w-full flex justify-between items-center bg-surface-container-low rounded-lg p-4 mb-8">
              <div>
                <p class="text-secondary text-xs font-semibold uppercase tracking-widest mb-1">Commission</p>
                <p id="team-comm" class="text-on-surface font-bold text-xl">$0.00</p>
              </div>
              <div class="h-8 w-px bg-surface-variant"></div>
              <div class="text-right">
                <p class="text-secondary text-xs font-semibold uppercase tracking-widest mb-1">Status</p>
                <span class="text-tertiary font-bold text-sm bg-on-tertiary-container px-2 py-0.5 rounded">Active</span>
              </div>
            </div>
            <button class="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg active:scale-[0.98] transition-transform text-lg flex items-center justify-center gap-2">
              <span class="material-symbols-outlined text-sm">account_balance_wallet</span>
              Receive
            </button>
          </div>
        </div>
      </section>
      <!-- User List Section -->
      <section>
        <div class="flex justify-between items-end mb-6">
          <div>
            <h2 class="text-on-surface font-bold text-2xl tracking-tight">Total people</h2>
            <p class="text-primary font-extrabold text-3xl">0</p>
          </div>
          <button class="text-primary font-bold text-sm hover:underline">View All</button>
        </div>
        <div class="bg-surface-container-low rounded-xl overflow-hidden">
          <div class="grid grid-cols-3 px-6 py-4 bg-surface-container-high/50">
            <span class="text-secondary font-bold text-[10px] uppercase tracking-widest">User</span>
            <span class="text-secondary font-bold text-[10px] uppercase tracking-widest text-center">Contribution</span>
            <span class="text-secondary font-bold text-[10px] uppercase tracking-widest text-right">State</span>
          </div>
          <div class="flex flex-col items-center justify-center py-20 px-6">
            <div class="w-32 h-32 bg-surface-container-highest rounded-full flex items-center justify-center mb-6 relative">
              <span class="material-symbols-outlined text-secondary text-5xl opacity-40">group_off</span>
              <div class="absolute inset-0 rounded-full border-2 border-dashed border-secondary/20"></div>
            </div>
            <h3 class="text-on-surface font-bold text-lg mb-1">No data available</h3>
            <p class="text-secondary text-sm text-center max-w-[200px]">Your team performance metrics will appear here once members join.</p>
          </div>
        </div>
      </section>
    </main>
`;

const RECORD_TEMPLATE = `
    <header class="bg-[#f9f9f9] dark:bg-neutral-900 sticky top-0 z-50">
      <div class="flex justify-between items-center w-full px-6 py-4">
        <button class="text-[#b90014] dark:text-[#e31b23] hover:opacity-80 transition-opacity">
          <span class="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 class="font-['Inter'] font-semibold text-lg tracking-tight text-on-surface">Record</h1>
        <div class="w-6"></div>
      </div>
      <div class="bg-[#e8e8e8] dark:bg-neutral-800 h-[1px]"></div>
    </header>
    <main class="flex-1 pb-24">
      <!-- Tabs -->
      <div class="bg-surface sticky top-[61px] z-40">
        <div class="flex px-4 pt-4 pb-2 gap-8">
          <button class="relative pb-2 text-[#b90014] font-bold text-sm">
            All
            <span class="absolute bottom-0 left-0 w-full h-1 bg-[#b90014] rounded-full"></span>
          </button>
          <button class="pb-2 text-secondary font-medium text-sm hover:text-on-surface transition-colors">Expect</button>
          <button class="pb-2 text-secondary font-medium text-sm hover:text-on-surface transition-colors">Finish</button>
        </div>
      </div>
      <!-- Task Cards List -->
      <div class="px-4 space-y-4 mt-2">
        <!-- Card 1 -->
        <div class="bg-surface-container-lowest rounded-xl p-4 shadow-sm">
          <div class="flex justify-between items-center mb-3">
            <span class="text-[10px] text-secondary font-medium tracking-tight">2023-10-24 14:22:45</span>
            <span class="text-[10px] text-secondary font-medium tracking-tight">NO. 20231024001422</span>
          </div>
          <div class="flex gap-4">
            <div class="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
              <img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBc7G7ajRVC6TP67GaBbRQ3J-wzl3ZUFzW-Tgxjke4nfWkozLhPHI-qD4CBXHBPtrwiYCZKac5ffnRC2ZEygdWD-m83uVNEPgnnznu531I2xMEw4wFWwOhqoe2PNZYQs9964Cn1oAkeVzrPe5xHTvbBqjZrRrogvpeBCaqblMq4IECibtgz9J_cSSEf6PPMb1Zcrrfww4KRp6VyhBZVEttbG9Ge8eqvdWR4BR5ua7R7wB_wriN14RdgLgmYjAA1DU1tjpwGlNCg5Xwq"/>
            </div>
            <div class="flex-1 flex flex-col justify-between">
              <div class="flex justify-between items-start">
                <h3 class="font-bold text-on-surface text-sm leading-tight max-w-[140px]">BAO Modern Chinese Cuisine</h3>
                <div class="text-right">
                  <p class="font-bold text-on-surface text-sm">$80.00</p>
                  <p class="text-secondary text-[11px]">x3</p>
                </div>
              </div>
              <div class="mt-2 space-y-0.5">
                <div class="flex justify-between items-center">
                  <span class="text-secondary text-[11px]">Amount:</span>
                  <span class="font-bold text-[#b90014] text-sm">$240.00</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-secondary text-[11px]">Commission:</span>
                  <span class="font-bold text-[#b90014] text-sm">$0.93 / 0.39%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- Card 2 -->
        <div class="bg-surface-container-lowest rounded-xl p-4 shadow-sm">
          <div class="flex justify-between items-center mb-3">
            <span class="text-[10px] text-secondary font-medium tracking-tight">2023-10-24 12:05:12</span>
            <span class="text-[10px] text-secondary font-medium tracking-tight">NO. 20231024001205</span>
          </div>
          <div class="flex gap-4">
            <div class="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
              <img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsiKXp2cg4Th2WSmCYTg2bMUmFLnwmYkgtvOXof8hMnmT2Impd7-fEjHbrF9CW3PX50_S9kUaPUS0wHfVeLL2ePJ6O9fpgvDMDNptzZA-i4FCvshY1A9u8lBpO0dzDuMZQVCM9qzENuAWSu_UNztyCm-9rUJ3bn7v6P0lNhroGsu0BCwaVLNASPSxNq9kQNU08RnQ5T86RzSjsDLus8glhZnCp03kJBEU5Ll2jJwgRfXvDTYv8xb0ZVheGY_fZtSmxlRHvsP0DLwLE"/>
            </div>
            <div class="flex-1 flex flex-col justify-between">
              <div class="flex justify-between items-start">
                <h3 class="font-bold text-on-surface text-sm leading-tight max-w-[140px]">Hishnik Steaks & Burgers</h3>
                <div class="text-right">
                  <p class="font-bold text-on-surface text-sm">$120.00</p>
                  <p class="text-secondary text-[11px]">x1</p>
                </div>
              </div>
              <div class="mt-2 space-y-0.5">
                <div class="flex justify-between items-center">
                  <span class="text-secondary text-[11px]">Amount:</span>
                  <span class="font-bold text-[#b90014] text-sm">$120.00</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-secondary text-[11px]">Commission:</span>
                  <span class="font-bold text-[#b90014] text-sm">$0.47 / 0.39%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
`;

const ORDER_DETAILS_TEMPLATE = `
    <header class="fixed top-0 w-full z-50 bg-[#f9f9f9] dark:bg-gray-900 h-16 border-none">
      <div class="flex items-center justify-between px-4 h-16 w-full max-w-7xl mx-auto">
        <div class="flex items-center gap-4">
          <button class="p-2 text-[#b90014] hover:bg-[#e8e8e8]/50 rounded-full active:scale-95 duration-200">
            <span class="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 class="font-['Inter'] font-semibold tracking-tight text-on-surface text-lg">Category Details</h1>
        </div>
        <div class="flex items-center gap-2">
          <button class="p-2 text-[#5e5e5e] hover:bg-[#e8e8e8]/50 rounded-full">
            <span class="material-symbols-outlined">more_vert</span>
          </button>
        </div>
      </div>
    </header>
    <main class="pt-20 px-4 max-w-7xl mx-auto space-y-6 pb-48">
      <!-- Hero Banner Section -->
      <section class="relative overflow-hidden rounded-xl h-64 shadow-sm group">
        <img alt="Luxury restaurant" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDM64i1QoaDkR3dbuDZkbmTXmTRNKZkcNvhZyS9JtK7j9MVTKj842Z0Kc5oocYb4i9foEtq4m4Rh8FSR5LNOaOZDIA2zPNPFozhzMKwVpLzJ27y6FLrxrKI9OEBIsMI-AAVES5rJzzii4peen2hzQVNthd_RwtYst3lPzAWJsLFF0wswjnfx74RHQ8NEsufbGJZZ_zql1IveqbxRCN2kQScC-irP_X7Cs6EvisyqwpEUumjM5vT0K4fdom8tmGQYyejbFrSSKwyme2-"/>
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div class="absolute bottom-0 left-0 p-6 w-full flex justify-between items-end">
          <div>
            <span class="inline-block px-3 py-1 mb-2 text-[10px] font-bold tracking-widest uppercase bg-primary text-on-primary rounded-full">Featured Partner</span>
            <h2 class="text-3xl font-extrabold text-white tracking-tighter">Grand Bistro & Lounge</h2>
            <p class="text-white/80 text-sm font-medium mt-1">Premium Dining Experience</p>
          </div>
          <div class="text-right">
            <div class="text-white/70 text-[10px] uppercase tracking-wider font-bold">Commission Range</div>
            <div class="text-2xl font-bold text-white">0.3 ~ 0.4</div>
          </div>
        </div>
      </section>
      <!-- Available Balance Card -->
      <section class="bg-surface-container-lowest p-6 rounded-lg shadow-[0_4px_24px_rgba(26,28,28,0.04)]">
        <div class="flex flex-col items-center">
          <span class="text-secondary text-xs font-label tracking-widest uppercase mb-1">Available Balance</span>
          <span id="dashboard-balance" class="text-4xl font-extrabold tracking-tighter text-on-surface">$100.00</span>
        </div>
      </section>
      <section class="grid grid-cols-2 gap-4">
        <div class="bg-surface-container-lowest p-6 rounded-lg shadow-[0_4px_24px_rgba(26,28,28,0.04)] flex flex-col justify-between h-full min-h-[160px]">
          <div class="flex flex-col gap-2">
            <div class="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center">
              <span class="material-symbols-outlined text-primary">account_balance_wallet</span>
            </div>
            <span class="text-secondary font-medium text-xs">Today's commission</span>
          </div>
          <div class="mt-4">
            <span id="dashboard-today-comm" class="text-3xl font-extrabold tracking-tight text-on-surface">$00.00</span>
            <span class="block text-[10px] text-tertiary font-bold uppercase mt-1 tracking-widest">+10% from yesterday</span>
          </div>
        </div>
        <div class="flex flex-col gap-4">
          <div class="bg-surface-container-lowest p-4 rounded-lg shadow-[0_4px_24px_rgba(26,28,28,0.04)] flex flex-col justify-between h-[calc(50%-0.5rem)] min-h-[72px]">
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 rounded-md bg-surface-container-low flex items-center justify-center">
                <span class="material-symbols-outlined text-primary text-sm">payments</span>
              </div>
              <span class="text-secondary font-medium text-[10px] uppercase tracking-wider">Per order</span>
            </div>
            <div class="mt-1">
              <span id="dashboard-comm-per-order" class="text-xl font-extrabold tracking-tight text-on-surface">$0.00</span>
            </div>
          </div>
          <div class="bg-surface-container-lowest p-4 rounded-lg shadow-[0_4px_24px_rgba(26,28,28,0.04)] flex flex-col justify-between h-[calc(50%-0.5rem)] min-h-[72px]">
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 rounded-md bg-surface-container-low flex items-center justify-center">
                <span class="material-symbols-outlined text-primary text-sm">shopping_bag</span>
              </div>
              <span class="text-secondary font-medium text-[10px] uppercase tracking-wider">Grab orders</span>
            </div>
            <div class="mt-1">
              <span id="dashboard-order-num" class="text-xl font-extrabold tracking-tight text-on-surface">00</span>
            </div>
          </div>
        </div>
      </section>
      <!-- Bento Photo Gallery Section -->
      <section class="space-y-4">
        <div class="flex items-end justify-between">
          <h3 class="text-xl font-extrabold tracking-tight">Cuisine Gallery</h3>
          <span class="text-primary font-bold text-xs uppercase tracking-widest">View All</span>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 h-[400px]">
          <div class="col-span-2 row-span-2 relative rounded-lg overflow-hidden group">
            <img alt="Signature dish" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKQrahUQ3LV6tw2WUff2qv0EVamyfyPQFJKXr8gyuypDje-Zh8i99w7MswwAF1d-x3rxCSwp0UC1FO8R4VV9_sZfRMZgf--hVjd43sjlWTpr-QYph12dDRXbDpxkWuGzv5KOVXxORWrcBNCyelhJ3CUyhbaXkuJcJ-LhGudQEu2VJYaIEeWvdu_AkJ2QRHHCdA9xNlZ9nxiDdZ6PtbAUNXG9QHF1azgxk7Gn-vM_57HlCE61EaM9vwMOEJ_pxd7XtKEIdAOF19Lk0j"/>
          </div>
          <div class="relative rounded-lg overflow-hidden group">
            <img alt="Healthy salad bowl" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFnLjjQ3bGEozLXGQqmCnzMR0UVDzwANhIaZ6nvOWO9ravcvJWBWyc3uO3xxZRnnzlJu_IjWOSY0HgN0OorucTvt_KMWnVVO_ehn6DZNV8oI3RB1iDtBMIirAuQB44cukUavyRXE6xDiFHvSNkQtyLVpvNU-nr4aQPKGEJX4ZlXvqj7WqagBZMOrPz5ZLh9flwsHG7FZfNfpV74WQTHrsWgJVLlDVYehDdYNjuCBbUUKim4rT4FICDwUkaFZopXkyiNaQWircrslEc"/>
          </div>
          <div class="relative rounded-lg overflow-hidden group">
            <img alt="Fresh pizza" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8MpwObg2U3mD-u1nsk7_ZwpHx7OIbw4iJS1-ABEPaz8Yj-_nmI5lIKhLiZlz2s4FaPGSkikvbVgIWGRhlMjYa0iI2kN_eaKbjAcQUU7s8qtp422JPgTWFjcKKV2f5aiw1Ce0w_Pbp6yekcJ7j_Mo4Ve0KQw0sRQ5qFzDxnPkt91bkxLsGT42PRmCYbcDERmeUFeBz-yC6EkQ9T5UdrRMsHTwISuFoWoC3FEqVEZ3FEcnqT4vsEdqgh8atourVO_z_fQG7WZ6p9tf1"/>
          </div>
          <div class="col-span-2 relative rounded-lg overflow-hidden group">
            <img alt="Grilled meats" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoHTUAXmnVfthFBD6Fjg4KzR1HnnyU0D5Jsak4rDSkw8pUoTJKlotyFU3hbbP7Opxqdfc9mTXZQN7I8sNAtRiNfkpYEtv_0ZbidCofu3mrRhW6DppvnzPOQLzW4olQobscvXtHZ0d3paK6m2wyfyp055LGjA1VUtld6yVFVP6csCEo_Hcblks9Q3gjjQHtvqKj7JpylzubkzcwkYGGnLWt7zZqNw8-0jtkqCyYKAJ0NkewjN5qtXaw8X20pqTlq0pnVEa24XsS4DRB"/>
          </div>
        </div>
      </section>
    </main>
    <div class="fixed left-0 w-full px-6 z-40 pointer-events-none bottom-32">
      <div class="max-w-7xl mx-auto flex justify-center">
        <button id="start-grab-btn" class="pointer-events-auto w-full md:w-auto md:px-16 h-14 bg-[#b90014] text-white font-bold text-lg rounded-xl shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all">
          <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1">bolt</span>
          Start grabbing orders
        </button>
      </div>
    </div>
    <div class="hidden fixed inset-0 z-[100] flex items-center justify-center bg-on-surface/40 backdrop-blur-md" id="grab-overlay">
      <div class="bg-surface-container-lowest p-10 rounded-xl max-w-xs w-full text-center shadow-2xl space-y-6">
        <div id="grab-countdown-ui">
          <div class="relative w-24 h-24 mx-auto">
            <svg class="w-full h-full transform -rotate-90" viewbox="0 0 96 96">
              <circle cx="48" cy="48" fill="none" r="44" stroke="#e8e8e8" stroke-width="4"></circle>
              <circle id="grab-spinner-circle" cx="48" cy="48" fill="none" r="44" stroke="#b90014" stroke-dasharray="276.46" stroke-dashoffset="0" stroke-linecap="round" stroke-width="4"></circle>
            </svg>
            <div id="grab-timer-text" class="absolute inset-0 flex items-center justify-center text-3xl font-extrabold text-primary">5</div>
          </div>
          <button class="text-secondary text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors" onclick="document.getElementById('grab-overlay').classList.add('hidden')">Cancel</button>
        </div>
        <div id="grab-result-ui" class="hidden">
          <div class="mb-4 rounded-lg overflow-hidden h-32 relative">
            <img id="grab-result-img" class="w-full h-full object-cover" src="" alt="Restaurant" />
          </div>
          <h4 id="grab-result-title" class="text-lg font-bold">Restaurant Name</h4>
          <div class="flex justify-between items-center mt-4">
            <span class="text-secondary text-sm">Amount:</span>
            <span id="grab-result-amount" class="font-bold text-lg text-on-surface">$0.00</span>
          </div>
          <div class="flex justify-between items-center mt-2">
            <span class="text-secondary text-sm">Commission:</span>
            <span id="grab-result-comm" class="font-bold text-lg text-primary">$0.00</span>
          </div>
          <button id="grab-complete-btn" class="mt-6 w-full py-3 bg-[#b90014] text-white font-bold rounded-lg active:scale-95 transition-transform">Complete Order</button>
        </div>
      </div>
    </div>
`;

const WITHDRAW_TEMPLATE = `
<header class="w-full top-0 sticky z-50 bg-[#f9f9f9] dark:bg-neutral-900 border-b border-surface-container-high">
<div class="flex items-center px-4 py-3 w-full justify-between">
<div class="flex items-center gap-3">
<button id="withdraw-back-btn" class="material-symbols-outlined text-neutral-500 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors rounded-full p-1 active:scale-95 duration-150">arrow_back</button>
<h1 class="font-['Inter'] font-semibold text-lg tracking-tight text-on-surface">Withdraw</h1>
</div>
<div class="font-bold text-[#b90014]">OGILVY</div>
</div>
</header>
<main class="max-w-md mx-auto px-4 pt-6">
<!-- Balance Card - Editorial Depth -->
<section class="mb-8 p-6 bg-gradient-to-br from-primary to-primary-container rounded-xl text-on-primary shadow-xl relative overflow-hidden">
<div class="relative z-10">
<p class="text-xs font-label uppercase tracking-widest opacity-80 mb-1">Available Balance</p>
<h2 id="withdraw-balance" class="text-4xl font-headline font-extrabold tracking-tighter mb-4">$0.00</h2>
<div class="flex items-center gap-2 text-xs bg-white/20 w-fit px-3 py-1 rounded-full backdrop-blur-md">
<span class="material-symbols-outlined text-[14px]">verified_user</span>
<span>Verified Account</span>
</div>
</div>
<!-- Decorative Element -->
<div class="absolute -right-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
</section>
<!-- Withdrawal Form -->
<div class="space-y-6">
<!-- Crypto Network -->
<div class="space-y-2">
<label class="text-xs font-bold uppercase tracking-wider text-secondary ml-1">Crypto Network</label>
<div class="relative">
<select class="w-full h-14 pl-4 pr-10 appearance-none bg-surface-container-lowest border-none rounded-xl text-on-surface font-medium focus:ring-2 focus:ring-primary shadow-sm">
<option value="trc20">TRC20 (Tron Network)</option>
<option value="bnb">BNB (Binance Smart Chain)</option>
<option value="erc20">ERC20 (Ethereum Network)</option>
</select>
<span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-secondary">expand_more</span>
</div>
</div>
<!-- Wallet Address -->
<div class="space-y-2">
<label class="text-xs font-bold uppercase tracking-wider text-secondary ml-1">Wallet Address</label>
<div class="flex h-14 bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden focus-within:ring-2 focus-within:ring-primary transition-all">
<div class="flex items-center pl-4 pr-2 text-secondary">
<span class="material-symbols-outlined">account_balance_wallet</span>
</div>
<input class="flex-1 bg-transparent border-none focus:ring-0 text-on-surface font-medium placeholder:text-neutral-400" placeholder="Paste address here" type="text"/>
</div>
</div>
<!-- Amount Input -->
<div class="space-y-2">
<label class="text-xs font-bold uppercase tracking-wider text-secondary ml-1">Withdraw Amount</label>
<div class="flex h-14 bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden focus-within:ring-2 focus-within:ring-primary transition-all">
<div class="flex items-center pl-4 pr-2 text-secondary">
<span class="material-symbols-outlined">payments</span>
</div>
<input class="flex-1 bg-transparent border-none focus:ring-0 text-on-surface font-medium placeholder:text-neutral-400" placeholder="Min. $10" type="number"/>
<button class="px-4 text-primary font-bold text-xs uppercase tracking-tighter hover:bg-surface-container transition-colors">Max</button>
</div>
<div class="flex justify-between px-1">
<span class="text-[10px] text-secondary">Service fee: 2%</span>
<span class="text-[10px] text-secondary">Est. arrival: 5-15 mins</span>
</div>
</div>
<!-- Payment Password -->
<div class="space-y-2">
<label class="text-xs font-bold uppercase tracking-wider text-secondary ml-1">Payment Password</label>
<div class="flex h-14 bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden focus-within:ring-2 focus-within:ring-primary transition-all">
<div class="flex items-center pl-4 pr-2 text-secondary">
<span class="material-symbols-outlined">lock</span>
</div>
<input class="flex-1 bg-transparent border-none focus:ring-0 text-on-surface font-medium placeholder:text-neutral-400" placeholder="6-digit security pin" type="password"/>
<button class="px-4 text-secondary">
<span class="material-symbols-outlined">visibility_off</span>
</button>
</div>
</div>
<!-- Warning Info -->
<div class="bg-surface-container-low p-4 rounded-xl border-l-4 border-primary/40 flex gap-3">
<span class="material-symbols-outlined text-primary text-xl">info</span>
<p class="text-[11px] leading-relaxed text-secondary">Please ensure the recipient address supports the chosen network. Funds lost due to incorrect network selection or address cannot be recovered.</p>
</div>
<!-- Submit Button -->
<div class="pt-4">
<button id="withdraw-submit-btn" class="w-full h-14 bg-gradient-to-r from-primary to-primary-container text-white font-bold text-lg rounded-xl shadow-[0_8px_20px_rgba(185,0,20,0.25)] hover:shadow-[0_12px_24px_rgba(185,0,20,0.3)] active:scale-95 transition-all duration-200">Submit Withdrawal</button>
</div>
</div>
<!-- Recent Activity Header -->
<div class="mt-12 mb-4 flex justify-between items-end">
<h3 class="font-headline font-bold text-xl tracking-tight">Recent Activity</h3>
<button class="text-xs font-bold text-primary uppercase tracking-wider">View All</button>
</div>
<!-- Activity Cards (Bento-style items) -->
<div class="grid grid-cols-1 gap-3">
<div class="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex items-center justify-between border-b-0">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
<span class="material-symbols-outlined text-primary">call_received</span>
</div>
<div>
<p class="font-bold text-sm">USDT Withdrawal</p>
<p class="text-[10px] text-secondary">Oct 24, 2023 • 14:22</p>
</div>
</div>
<div class="text-right">
<p class="font-bold text-sm text-on-surface">-$1,200.00</p>
<p class="text-[10px] text-tertiary font-bold">Success</p>
</div>
</div>
<div class="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex items-center justify-between">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center">
<span class="material-symbols-outlined text-secondary">pending</span>
</div>
<div>
<p class="font-bold text-sm">USDT Withdrawal</p>
<p class="text-[10px] text-secondary">Oct 22, 2023 • 09:15</p>
</div>
</div>
<div class="text-right">
<p class="font-bold text-sm text-on-surface">-$500.00</p>
<p class="text-[10px] text-amber-600 font-bold">Processing</p>
</div>
</div>
</div>
</main>
<!-- Success Modal -->
<div class="fixed inset-0 z-[100] hidden" id="success-modal">
<div class="absolute inset-0 bg-on-surface/40 backdrop-blur-md"></div>
<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] max-w-sm bg-surface-container-lowest rounded-2xl p-8 text-center shadow-2xl">
<div class="w-20 h-20 bg-tertiary/10 rounded-full flex items-center justify-center mx-auto mb-6">
<span class="material-symbols-outlined text-tertiary text-5xl" style="font-variation-settings: 'FILL' 1;">check_circle</span>
</div>
<h3 class="text-2xl font-headline font-extrabold text-on-surface mb-2 leading-tight">Withdrawal Request Successful</h3>
<p class="text-secondary text-sm leading-relaxed mb-8">Your request has been submitted and is being processed. You will be redirected to your dashboard shortly.</p>
<button id="modal-redirect-btn" class="w-full h-14 bg-on-surface text-surface rounded-xl font-bold text-base hover:opacity-90 active:scale-95 transition-all">Redirecting to Mine page...</button>
</div>
</div>
`;

const pages = {
  login: LOGIN_TEMPLATE,
  signup: SIGNUP_TEMPLATE,
  recharge: RECHARGE_TEMPLATE,
  home: HOME_TEMPLATE,
  grab_orders: GRAB_ORDERS_TEMPLATE,
  withdraw: WITHDRAW_TEMPLATE,
  mine: MINE_TEMPLATE,
  team: TEAM_TEMPLATE,
  record: RECORD_TEMPLATE,
  order_details: ORDER_DETAILS_TEMPLATE,
};

const bottomNavTemplate = (currentRoute) => {
  const navItems = [
    { route: "home", icon: "home", label: "Home" },
    { route: "grab_orders", icon: "shopping_bag", label: "Grab orders" },
    { route: "record", icon: "history", label: "Record" },
    { route: "team", icon: "group", label: "Team" },
    { route: "mine", icon: "person", label: "Mine" },
  ];

  return `
    <nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl z-50 rounded-t-3xl shadow-[0_-4px_24px_rgba(26,28,28,0.06)] border-none">
        ${navItems
          .map((item) => {
            const isActive =
              currentRoute === item.route ||
              (currentRoute === "order_details" &&
                item.route === "grab_orders");
            const activeColor = isActive
              ? "text-[#b90014] dark:text-[#e31b23] font-bold scale-110"
              : "text-neutral-500 dark:text-neutral-400 hover:text-[#b90014]";
            const fillStyle = isActive
              ? "style=\"font-variation-settings: 'FILL' 1\""
              : "";
            return `
            <a href="#${item.route}" onclick="window.scrollTo(0,0)" class="flex flex-col items-center justify-center transition-all ${activeColor}">
                <span class="material-symbols-outlined text-[24px]" ${fillStyle}>${item.icon}</span>
                <span class="font-['Inter'] text-[11px] font-medium tracking-wide uppercase mt-1">${item.label}</span>
            </a>
            `;
          })
          .join("")}
    </nav>
    `;
};

function navigate(route) {
  if (!pages[route]) route = "login";
  let htmlContent = pages[route];

  // Initialize global state if needed
  if (!window.appState) {
    window.appState = {
      balance: 100.0,
      todayComm: 0.0,
      totalComm: 0.0,
      orderNum: 0,
      perOrder: 0.0,
    };
  }

  // Render bottom navigation conditionally
  const hideNavRoutes = ["login", "signup", "recharge", "withdraw"];
  if (!hideNavRoutes.includes(route)) {
    htmlContent += bottomNavTemplate(route);
  }

  document.getElementById("router-view").innerHTML = htmlContent;
  window.location.hash = route;

  // Resume dashboard values if navigating to order_details, mine, team, or withdraw
  if (
    route === "order_details" ||
    route === "mine" ||
    route === "team" ||
    route === "withdraw"
  ) {
    const todayCommEl = document.getElementById("dashboard-today-comm");
    const perOrderEl = document.getElementById("dashboard-comm-per-order");
    const orderNumEl = document.getElementById("dashboard-order-num");
    const totalRetEl = document.getElementById("dashboard-balance");

    // For Mine and Team pages
    const mineBalanceEl = document.getElementById("mine-balance");
    const mineTodComm = document.getElementById("mine-today-comm");
    const mineTotalComm = document.getElementById("mine-total-comm");
    const teamBalanceEl = document.getElementById("team-balance");
    const teamCommEl = document.getElementById("team-comm");
    const withdrawBalanceEl = document.getElementById("withdraw-balance");

    if (todayCommEl)
      todayCommEl.innerText = `$${window.appState.todayComm.toFixed(2)}`;
    if (perOrderEl)
      perOrderEl.innerText = `$${window.appState.perOrder.toFixed(2)}`;
    if (orderNumEl) orderNumEl.innerText = window.appState.orderNum.toString();
    if (totalRetEl)
      totalRetEl.innerText = `$${window.appState.balance.toFixed(2)}`;

    if (mineBalanceEl)
      mineBalanceEl.innerText = `$${window.appState.balance.toFixed(2)}`;
    if (mineTodComm)
      mineTodComm.innerText = `$${window.appState.todayComm.toFixed(2)}`;
    if (mineTotalComm)
      mineTotalComm.innerText = `$${window.appState.totalComm.toFixed(2)}`;
    if (teamBalanceEl)
      teamBalanceEl.innerText = window.appState.balance.toFixed(2);
    if (teamCommEl)
      teamCommEl.innerText = `$${window.appState.totalComm.toFixed(2)}`;
    if (withdrawBalanceEl)
      withdrawBalanceEl.innerText = `$${window.appState.balance.toFixed(2)}`;
  }

  window.scrollTo(0, 0);
  attachDynamicInteractions();
}

function attachDynamicInteractions() {
  // Recharge button in Mine page
  const rechargeBtn = document.querySelector("button.editorial-gradient");
  if (rechargeBtn && window.location.hash === "#mine") {
    rechargeBtn.onclick = () => navigate("recharge");
  }

  // Copy address button in Recharge page
  const copyBtn = document.getElementById("copy-address-btn");
  if (copyBtn) {
    copyBtn.onclick = () => {
      const address = document.getElementById("recharge-address").innerText;
      navigator.clipboard.writeText(address).then(() => {
        alert("USDT Address copied to clipboard!");
      });
    };
  }

  // Generic back buttons (material icons)
  const backBtns = document.querySelectorAll("span.material-symbols-outlined");
  backBtns.forEach((btn) => {
    if (btn.innerText === "arrow_back") {
      btn.parentElement.style.cursor = "pointer";
      btn.parentElement.onclick = (e) => {
        e.preventDefault();
        // Special case for recharge back to mine
        if (window.location.hash === "#recharge") {
          navigate("mine");
        } else if (
          window.location.hash === "#login" ||
          window.location.hash === "#signup"
        ) {
          // Do nothing or navigate home if logged in (for now just back)
          history.back();
        } else {
          history.back();
        }
      };
    }
  });

  const orderCards = document.querySelectorAll(
    ".group.relative.overflow-hidden.bg-gradient-to-br",
  );
  orderCards.forEach((card) => {
    card.onclick = (e) => {
      const text = card.innerText.toLowerCase();
      if (text.includes("restaurant")) {
        navigate("order_details");
      } else {
        alert("No Order to Pick");
      }
    };
  });

  // Team member cards or buttons
  const ctas = document.querySelectorAll("button");
  ctas.forEach((btn) => {
    if (!btn.onclick && !btn.closest("nav")) {
      btn.addEventListener("click", () => {
        const text = btn.innerText.trim().toLowerCase();
        if (text.includes("sign in") || text.includes("sign-in")) {
          // Handled by templates/forms
        } else if (text.includes("withdraw")) {
          navigate("withdraw");
        } else if (text.includes("copy link")) {
          alert("Referral URL copied to clipboard!");
        }
      });
    }
  });

  const withdrawBtn = document.getElementById("withdraw-btn");
  if (withdrawBtn && window.location.hash === "#mine") {
    withdrawBtn.onclick = () => navigate("withdraw");
  }

  // Withdraw Page Actions
  const withdrawSubmitBtn = document.getElementById("withdraw-submit-btn");
  if (withdrawSubmitBtn) {
    withdrawSubmitBtn.onclick = () => {
      document.getElementById("success-modal").classList.remove("hidden");
      setTimeout(() => {
        navigate("mine");
      }, 2000);
    };
  }

  const modalRedirectBtn = document.getElementById("modal-redirect-btn");
  if (modalRedirectBtn) {
    modalRedirectBtn.onclick = () => navigate("mine");
  }

  const withdrawBackBtn = document.getElementById("withdraw-back-btn");
  if (withdrawBackBtn) {
    withdrawBackBtn.onclick = () => navigate("mine");
  }

  const startGrabBtn = document.getElementById("start-grab-btn");
  if (startGrabBtn) {
    startGrabBtn.onclick = () => {
      const overlay = document.getElementById("grab-overlay");
      const countdownUI = document.getElementById("grab-countdown-ui");
      const resultUI = document.getElementById("grab-result-ui");
      const timerText = document.getElementById("grab-timer-text");
      const spinnerCircle = document.getElementById("grab-spinner-circle");

      overlay.classList.remove("hidden");
      countdownUI.classList.remove("hidden");
      resultUI.classList.add("hidden");

      let timeLeft = 5;
      timerText.innerText = timeLeft;
      spinnerCircle.style.strokeDashoffset = "276";
      spinnerCircle.style.transition = "none";
      // trigger reflow
      void spinnerCircle.offsetWidth;
      spinnerCircle.style.transition = `stroke-dashoffset ${timeLeft}s linear`;
      spinnerCircle.style.strokeDashoffset = "0";

      if (window.grabInterval) clearInterval(window.grabInterval);

      window.grabInterval = setInterval(() => {
        timeLeft--;
        if (timeLeft > 0) {
          timerText.innerText = timeLeft;
        } else {
          clearInterval(window.grabInterval);
          showGrabResult();
        }
      }, 1000);
    };
  }
}

// Loading Data
async function loadData() {
  try {
    const response = await fetch("restaurants.json");
    const data = await response.json();
    // console.log(data);
    return data;
  } catch (error) {
    console.error("Error loading data:", error);
    return [];
  }
}
loadData().then((data) => {
  const restaurant = data;
  // console.log(restaurant); // ✅ actual array
});

const restaurants = [
  {
    name: "Grand Bistro & Lounge",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDM64i1QoaDkR3dbuDZkbmTXmTRNKZkcNvhZyS9JtK7j9MVTKj842Z0Kc5oocYb4i9foEtq4m4Rh8FSR5LNOaOZDIA2zPNPFozhzMKwVpLzJ27y6FLrxrKI9OEBIsMI-AAVES5rJzzii4peen2hzQVNthd_RwtYst3lPzAWJsLFF0wswjnfx74RHQ8NEsufbGJZZ_zql1IveqbxRCN2kQScC-irP_X7Cs6EvisyqwpEUumjM5vT0K4fdom8tmGQYyejbFrSSKwyme2-",
  },
  {
    name: "BAO Modern Chinese Cuisine",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBc7G7ajRVC6TP67GaBbRQ3J-wzl3ZUFzW-Tgxjke4nfWkozLhPHI-qD4CBXHBPtrwiYCZKac5ffnRC2ZEygdWD-m83uVNEPgnnznu531I2xMEw4wFWwOhqoe2PNZYQs9964Cn1oAkeVzrPe5xHTvbBqjZrRrogvpeBCaqblMq4IECibtgz9J_cSSEf6PPMb1Zcrrfww4KRp6VyhBZVEttbG9Ge8eqvdWR4BR5ua7R7wB_wriN14RdgLgmYjAA1DU1tjpwGlNCg5Xwq",
  },
  {
    name: "Hishnik Steaks & Burgers",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsiKXp2cg4Th2WSmCYTg2bMUmFLnwmYkgtvOXof8hMnmT2Impd7-fEjHbrF9CW3PX50_S9kUaPUS0wHfVeLL2ePJ6O9fpgvDMDNptzZA-i4FCvshY1A9u8lBpO0dzDuMZQVCM9qzENuAWSu_UNztyCm-9rUJ3bn7v6P0lNhroGsu0BCwaVLNASPSxNq9kQNU08RnQ5T86RzSjsDLus8glhZnCp03kJBEU5Ll2jJwgRfXvDTYv8xb0ZVheGY_fZtSmxlRHvsP0DLwLE",
  },
];

function showGrabResult() {
  const countdownUI = document.getElementById("grab-countdown-ui");
  const resultUI = document.getElementById("grab-result-ui");
  countdownUI.classList.add("hidden");
  resultUI.classList.remove("hidden");

  const rest = restaurants[Math.floor(Math.random() * restaurants.length)];
  const amount = Math.random() * (150 - 50) + 50;
  const commission = amount * (Math.random() * (0.007 - 0.004) + 0.004); // 0.3% - 0.4%

  document.getElementById("grab-result-img").src = rest.img;
  document.getElementById("grab-result-title").innerText = rest.name;
  document.getElementById("grab-result-amount").innerText =
    `$${amount.toFixed(2)}`;
  document.getElementById("grab-result-comm").innerText =
    `$${commission.toFixed(2)}`;

  const completeBtn = document.getElementById("grab-complete-btn");
  completeBtn.onclick = () => {
    document.getElementById("grab-overlay").classList.add("hidden");
    if (window.appState) {
      window.appState.todayComm += commission;
      window.appState.orderNum += 1;
      window.appState.perOrder =
        window.appState.todayComm / window.appState.orderNum;
      window.appState.balance += commission; // Update balance with commission
      window.appState.totalComm += commission;

      const todayCommEl = document.getElementById("dashboard-today-comm");
      const perOrderEl = document.getElementById("dashboard-comm-per-order");
      const orderNumEl = document.getElementById("dashboard-order-num");
      const totalRetEl = document.getElementById("dashboard-balance");
      const mineBalanceEl = document.getElementById("mine-balance");
      const mineTodComm = document.getElementById("mine-today-comm");
      const mineTotalComm = document.getElementById("mine-total-comm");
      const teamBalanceEl = document.getElementById("team-balance");
      const teamCommEl = document.getElementById("team-comm");

      if (todayCommEl)
        todayCommEl.innerText = `$${window.appState.todayComm.toFixed(2)}`;
      if (perOrderEl)
        perOrderEl.innerText = `$${window.appState.perOrder.toFixed(2)}`;
      if (orderNumEl)
        orderNumEl.innerText = window.appState.orderNum.toString();
      if (totalRetEl)
        totalRetEl.innerText = `$${window.appState.balance.toFixed(2)}`;

      if (mineBalanceEl)
        mineBalanceEl.innerText = `$${window.appState.balance.toFixed(2)}`;
      if (mineTodComm)
        mineTodComm.innerText = `$${window.appState.todayComm.toFixed(2)}`;
      if (mineTotalComm)
        mineTotalComm.innerText = `$${window.appState.totalComm.toFixed(2)}`;
      if (teamBalanceEl)
        teamBalanceEl.innerText = window.appState.balance.toFixed(2);
      if (teamCommEl)
        teamCommEl.innerText = `$${window.appState.totalComm.toFixed(2)}`;
    }
  };
}

window.addEventListener("hashchange", () => {
  const route = window.location.hash.replace("#", "") || "home";
  navigate(route);
});

// Initial load
document.addEventListener("DOMContentLoaded", () => {
  const initialRoute = window.location.hash.replace("#", "") || "login";
  navigate(initialRoute);
});
