/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import OrderFormOne from './components/OrderFormOne';
import OrderFormTwo from './components/OrderFormTwo';
import OrderFormThree from './components/OrderFormThree';

type ActiveView = 'home' | 'form1' | 'form2' | 'form3';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');

  if (activeView !== 'home') {
    const isOrangeTheme = activeView === 'form2';
    const isBlueTheme = activeView === 'form3';

    return (
      <div className="min-h-screen flex flex-col">
        <nav
          aria-label="Form switcher"
          className={`w-full border-b px-4 h-12 flex items-center justify-between gap-4 shrink-0 ${
            isOrangeTheme
              ? 'bg-[#e94f0b] border-white/20 text-white'
              : isBlueTheme
                ? 'bg-white border-[#d6deeb] text-[#111827]'
                : 'bg-white border-[#d9d9d9] text-[#222222]'
          }`}
        >
          <button
            type="button"
            onClick={() => setActiveView('home')}
            className={`inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 rounded-[3px] px-1.5 py-1 cursor-pointer ${
              isOrangeTheme
                ? 'focus-visible:outline-white'
                : isBlueTheme
                  ? 'focus-visible:outline-[#5161db]'
                  : 'focus-visible:outline-[#037204]'
            }`}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back</span>
          </button>

          <div
            className={`inline-flex items-center p-0.5 rounded-[5px] gap-0.5 ${
              isOrangeTheme ? 'bg-black/15' : 'bg-[#ececec]'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveView('form1')}
              className={`px-3 py-1 text-[13px] font-semibold rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'form1'
                  ? 'bg-[#037204] text-white'
                  : isOrangeTheme
                    ? 'text-white/90 hover:text-white'
                    : 'text-[#4b5563] hover:text-[#111827]'
              }`}
            >
              Form 1
            </button>
            <button
              type="button"
              onClick={() => setActiveView('form2')}
              className={`px-3 py-1 text-[13px] font-semibold rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'form2'
                  ? 'bg-white text-[#ff5a10]'
                  : isOrangeTheme
                    ? 'text-white/90 hover:text-white'
                    : 'text-[#4b5563] hover:text-[#111827]'
              }`}
            >
              Form 2
            </button>
            <button
              type="button"
              onClick={() => setActiveView('form3')}
              className={`px-3 py-1 text-[13px] font-semibold rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'form3'
                  ? 'bg-[#5161db] text-white'
                  : isOrangeTheme
                    ? 'text-white/90 hover:text-white'
                    : 'text-[#4b5563] hover:text-[#111827]'
              }`}
            >
              Form 3
            </button>
          </div>
        </nav>

        <main className="flex-1 flex flex-col">
          {activeView === 'form1' && <OrderFormOne />}
          {activeView === 'form2' && <OrderFormTwo />}
          {activeView === 'form3' && <OrderFormThree />}
        </main>
      </div>
    );
  }

  return (
    <main className="min-h-screen w-full bg-[#f4f4f5] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[1080px]">
        <div className="text-center mb-9">
          <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-[#18181b]">
            Order Forms
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Form 1 Card */}
          <button
            type="button"
            onClick={() => setActiveView('form1')}
            className="group text-left bg-white border border-[#e4e4e7] rounded-[8px] overflow-hidden transition-all hover:border-[#037204] hover:shadow-[0_8px_24px_rgba(3,114,4,0.10)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#037204] flex flex-col cursor-pointer"
          >
            <div className="w-full bg-[#ebebeb] p-4 flex-1 flex items-center justify-center">
              <div className="w-full border border-[#df8296] rounded-[2px] bg-[#ebebeb] overflow-hidden">
                <div className="bg-[#037204] py-2 px-2 text-center">
                  <span className="font-bn text-[10px] font-bold text-white leading-none">
                    অর্ডার করতে নিচের ফর্মটি পূরণ করুন
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 p-3">
                  <div className="space-y-2">
                    <div className="h-1.5 w-12 bg-[#555555]/40 rounded-[1px]" />
                    <div className="h-3.5 w-full bg-white border border-[#cfcfcf] rounded-[2px]" />
                    <div className="h-3.5 w-full bg-white border border-[#cfcfcf] rounded-[2px]" />
                    <div className="h-3.5 w-full bg-white border border-[#cfcfcf] rounded-[2px]" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-1.5 w-10 bg-[#555555]/40 rounded-[1px]" />
                    <div className="flex items-center gap-1.5 border-b border-dashed border-[#cfcfcf] pb-1.5">
                      <div className="w-4 h-4 rounded-[2px] bg-[#8f4c2f] shrink-0" />
                      <div className="h-1.5 flex-1 bg-[#666666]/35 rounded-[1px]" />
                    </div>
                    <div className="h-1.5 w-full bg-[#666666]/25 rounded-[1px]" />
                    <div className="h-5 w-full bg-[#f5f5f5] rounded-[2px] border border-[#e2e2e2]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4 border-t border-[#ececee]">
              <div>
                <div className="text-[17px] font-bold text-[#18181b]">Form 1</div>
                <div className="text-[13px] text-[#52525b] font-bn mt-0.5">
                  আমন ধানের লাল চাল · <span className="font-sans tabular-nums">৳ 150.00</span>
                </div>
              </div>
              <ChevronRight
                className="w-5 h-5 text-[#71717a] group-hover:text-[#037204] group-hover:translate-x-0.5 transition-all shrink-0"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* Form 2 Card */}
          <button
            type="button"
            onClick={() => setActiveView('form2')}
            className="group text-left bg-white border border-[#e4e4e7] rounded-[8px] overflow-hidden transition-all hover:border-[#ff5a10] hover:shadow-[0_8px_24px_rgba(255,90,16,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a10] flex flex-col cursor-pointer"
          >
            <div className="w-full bg-[#ff5a10] p-4 flex-1 flex items-center justify-center">
              <div className="w-full bg-white rounded-[6px] border-t-[3px] border-t-[#5c54f5] overflow-hidden shadow-sm">
                <div className="grid grid-cols-[1.22fr_0.78fr] gap-2.5 p-3">
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-12 bg-[#111827]/50 rounded-[1px]" />
                    <div className="h-3 w-full border border-[#e2e5e9] rounded-[2px]" />
                    <div className="border border-[#e2e5e9] rounded-[2px] divide-y divide-[#eaedf0]">
                      <div className="h-3 w-full" />
                      <div className="h-3 w-full" />
                      <div className="h-3 w-full" />
                    </div>
                    <div className="h-4 w-full border border-[#e2e5e9] rounded-[2px] bg-[#fafbff]" />
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 w-9 bg-[#111827]/50 rounded-[1px]" />
                    <div className="border border-[#e2e5e9] rounded-[3px] p-1.5 space-y-1.5">
                      <div className="flex items-center gap-1 pb-1 border-b border-[#eaedf0]">
                        <div className="w-4 h-4 rounded-[2px] bg-[#ebe5dc] shrink-0" />
                        <div className="h-1.5 flex-1 bg-[#6b7280]/35 rounded-[1px]" />
                      </div>
                      <div className="h-1.5 w-full bg-[#e5e7eb] rounded-[1px]" />
                      <div className="h-1.5 w-full bg-[#e5e7eb] rounded-[1px]" />
                      <div className="h-2 w-full bg-[#374151]/45 rounded-[1px]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4 border-t border-[#ececee]">
              <div>
                <div className="text-[17px] font-bold text-[#18181b]">Form 2</div>
                <div className="text-[13px] text-[#52525b] font-bn mt-0.5">
                  নামাজের খিমার · <span className="font-sans tabular-nums">1,090.00৳</span>
                </div>
              </div>
              <ChevronRight
                className="w-5 h-5 text-[#71717a] group-hover:text-[#ff5a10] group-hover:translate-x-0.5 transition-all shrink-0"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* Form 3 Card */}
          <button
            type="button"
            onClick={() => setActiveView('form3')}
            className="group text-left bg-white border border-[#e4e4e7] rounded-[8px] overflow-hidden transition-all hover:border-[#5161db] hover:shadow-[0_8px_24px_rgba(81,97,219,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5161db] flex flex-col cursor-pointer"
          >
            <div className="w-full bg-[#f4f7fc] p-4 flex-1 flex items-center justify-center">
              <div className="w-full bg-white border border-[#7d838a] rounded-[2px] overflow-hidden">
                <div className="grid grid-cols-[1.22fr_0.78fr] gap-2.5 p-3">
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-12 bg-[#111827]/50 rounded-[1px]" />
                    <div className="h-2.5 w-full border border-[#e5e7eb] rounded-[2px]" />
                    <div className="h-2.5 w-full border border-[#e5e7eb] rounded-[2px]" />
                    <div className="border border-[#e5e7eb] rounded-[2px] divide-y divide-[#eaedf0]">
                      <div className="h-2.5 w-full bg-[#f5f6fa]" />
                      <div className="flex items-center gap-1 px-1 py-0.5">
                        <span className="w-2 h-2 rounded-full bg-[#e2136e]" />
                        <span className="w-2 h-2 rounded-[1px] bg-[#8c3494]" />
                        <span className="w-2 h-2 rounded-full bg-[#f15a24]" />
                      </div>
                    </div>
                    <div className="h-3.5 w-full bg-[#5161db] rounded-[2px]" />
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 w-9 bg-[#111827]/50 rounded-[1px]" />
                    <div className="border border-[#e5e7eb] rounded-[2px] p-1.5 space-y-1.5">
                      <div className="flex items-center gap-1 pb-1 border-b border-[#eaedf0]">
                        <div className="w-4 h-4 rounded-[2px] bg-[#4d7c2b] shrink-0" />
                        <div className="h-1.5 flex-1 bg-[#6b7280]/35 rounded-[1px]" />
                      </div>
                      <div className="h-1.5 w-full bg-[#e5e7eb] rounded-[1px]" />
                      <div className="h-1.5 w-full bg-[#e5e7eb] rounded-[1px]" />
                      <div className="h-2 w-full bg-[#374151]/45 rounded-[1px]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4 border-t border-[#ececee]">
              <div>
                <div className="text-[17px] font-bold text-[#18181b]">Form 3</div>
                <div className="text-[13px] text-[#52525b] font-bn mt-0.5">
                  সজনে পাতার গুড়া · <span className="font-sans tabular-nums">৳ 500.00</span>
                </div>
              </div>
              <ChevronRight
                className="w-5 h-5 text-[#71717a] group-hover:text-[#5161db] group-hover:translate-x-0.5 transition-all shrink-0"
                aria-hidden="true"
              />
            </div>
          </button>
        </div>
      </div>
    </main>
  );
}
