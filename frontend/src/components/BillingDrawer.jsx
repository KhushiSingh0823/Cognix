function BillingDrawer({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-[340px] bg-[#13151c] border border-white/[0.08] rounded-2xl p-7 flex flex-col gap-5"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 className="text-[17px] font-semibold text-slate-100">Billing</h2>
        <p className="text-[13px] text-slate-500">Manage your plan and usage.</p>
        <button
          className="w-full py-[10px] rounded-xl text-sm font-medium bg-white text-black cursor-pointer"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default BillingDrawer;
