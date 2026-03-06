function Footer() {
  return <footer className="bg-white border-t border-[#E5E7EB]">
      <div className="max-w-[1600px] mx-auto px-8 py-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-[11px] text-[#9CA3AF]">
            © 2025 GenAI 보안 검증 시스템
            <span className="mx-2 text-[#E5E7EB]">·</span>
            공개 상용 모델 기준 검증 체계 운영 중
          </p>
          <div className="flex items-center gap-5">
            {["\uBB38\uC758\uD558\uAE30", "\uC6B4\uC601 \uC815\uCC45"].map((item) => <a key={item} href="#" className="text-[11px] font-[400] text-[#9CA3AF] hover:text-[#374151] transition-colors">
                {item}
              </a>)}
            <span className="text-[10px] text-[#D1D5DB]">v1.0.2</span>
          </div>
        </div>
      </div>
    </footer>;
}
export {
  Footer
};
