/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f4f4f9] font-sans">
      <div className="text-center p-10 bg-white rounded-xl shadow-[0_4px_6px_rgba(0,0,0,0.1)] border border-gray-100 max-w-lg w-full mx-4">
        <h1 className="text-[#333] text-3xl font-bold mb-4">Deskbot Face 설치</h1>
        <p className="text-[#666] mb-8 text-base leading-relaxed">
          PC와 데스크봇을 USB로 연결한 후 아래 버튼을 클릭하세요.<br />
          <span className="text-sm text-gray-500 mt-2 block">(Chrome, Edge 브라우저 권장)</span>
        </p>
        
        <div className="flex justify-center min-h-[44px]">
          <esp-web-install-button manifest="/manifest.json"></esp-web-install-button>
        </div>
      </div>
    </div>
  );
}
