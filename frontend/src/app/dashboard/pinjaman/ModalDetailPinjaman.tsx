'use client'

import { useState, useEffect } from 'react'
import { 
  X, FileText, CheckCircle2, XCircle, Clock, AlertCircle, 
  User, CreditCard, Calendar, Info, Eye, Download
} from 'lucide-react'
import { api } from '@/lib/axios'
import { cn } from '@/lib/utils'
import { Pinjaman, formatRupiah, SyaratChecklistResponse } from './types'

interface Props {
  pinjaman: Pinjaman
  onClose: () => void
}

export default function ModalDetailPinjaman({ pinjaman, onClose }: Props) {
  const [checklist, setChecklist] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.get<SyaratChecklistResponse>(`/syarat-peminjaman/pinjaman/${pinjaman.id_pinjaman}/checklist`)
      .then(res => setChecklist(res.detail_syarat))
      .catch(e => console.error(e))
      .finally(() => setLoading(false))
  }, [pinjaman.id_pinjaman])

  const st = pinjaman.status.toLowerCase()
  const isApprove = st === 'disetujui' || st === 'lunas'
  const isReject = st === 'ditolak'
  const isRevision = st === 'dikembalikan'
  const isPending = st === 'pending' || st === 'menunggu'

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm p-4 flex items-center justify-center z-[60] py-8">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-full animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-surface-200 flex items-center justify-between bg-white shrink-0">
          <div>
            <h2 className="text-base font-black text-ink-800 tracking-tight">Detail Pinjaman</h2>
            <p className="text-[10px] text-ink-300 font-bold uppercase tracking-widest">{pinjaman.no_pinjaman}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-surface-100 rounded-xl transition-colors">
            <X className="w-5 h-5 text-ink-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Status Banner */}
          <div className={cn(
            "p-4 rounded-2xl border flex items-start gap-3",
            isApprove ? "bg-emerald-50 border-emerald-100 text-emerald-800" :
            isReject  ? "bg-red-50 border-red-100 text-red-800" :
            isRevision ? "bg-indigo-50 border-indigo-100 text-indigo-800" :
            "bg-amber-50 border-amber-100 text-amber-800"
          )}>
            {isApprove ? <CheckCircle2 className="w-5 h-5 mt-0.5" /> :
             isReject ? <XCircle className="w-5 h-5 mt-0.5" /> :
             <Clock className="w-5 h-5 mt-0.5" />}
            
            <div className="flex-1">
              <p className="text-sm font-black uppercase tracking-tight leading-tight">
                Status: {pinjaman.status.toUpperCase()}
              </p>
              {pinjaman.catatan_persetujuan && (
                <div className="mt-2 p-3 bg-white/50 rounded-xl border border-current/10">
                  <p className="text-[10px] font-bold opacity-60 uppercase mb-1">Catatan Admin/Ketua:</p>
                  <p className="text-xs italic leading-relaxed">"{pinjaman.catatan_persetujuan}"</p>
                </div>
              )}
            </div>
          </div>

          {/* Grid Info Utama */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-surface-50 p-4 rounded-2xl border border-surface-200">
                <p className="text-[10px] font-bold text-ink-300 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                  <User className="w-3 h-3" /> Anggota
                </p>
                <p className="text-sm font-bold text-ink-800">{pinjaman.nama_anggota}</p>
                <p className="text-[10px] text-ink-400">{pinjaman.no_pinjaman}</p>
              </div>
              
              <div className="bg-surface-50 p-4 rounded-2xl border border-surface-200">
                <p className="text-[10px] font-bold text-ink-300 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                  <Calendar className="w-3 h-3" /> Tanggal Pengajuan
                </p>
                <p className="text-sm font-bold text-ink-800">{pinjaman.tanggal_pengajuan}</p>
              </div>
            </div>

            <div className="bg-ink-900 p-4 rounded-2xl text-white flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-bold text-ink-400 uppercase tracking-widest mb-1">Nominal Pinjaman</p>
                  <p className="text-2xl font-black">{formatRupiah(pinjaman.nominal_pinjaman)}</p>
                </div>
                <CreditCard className="w-6 h-6 text-ink-600" />
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-2">
                <div>
                  <p className="text-[9px] font-bold text-ink-400 uppercase">Tenor</p>
                  <p className="text-xs font-bold">{pinjaman.lama_angsuran} Bln</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-ink-400 uppercase">Bunga</p>
                  <p className="text-xs font-bold">{pinjaman.bunga_persen}%</p>
                </div>
                <div className="col-span-2 mt-2">
                  <p className="text-[9px] font-bold text-ink-400 uppercase">Angsuran/Bln</p>
                  <p className="text-sm font-bold text-emerald-400">{formatRupiah(pinjaman.nominal_angsuran)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Keperluan */}
          <div className="bg-surface-50 p-4 rounded-2xl border border-surface-200">
            <p className="text-[10px] font-bold text-ink-300 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
              <Info className="w-3 h-3" /> Keperluan Pinjaman
            </p>
            <p className="text-sm text-ink-700 leading-relaxed">{pinjaman.keperluan || '—'}</p>
          </div>

          {/* Dokumen Syarat */}
          <section className="space-y-3">
             <h3 className="text-xs font-bold text-ink-800 uppercase tracking-widest flex items-center gap-2">
               <FileText className="w-4 h-4" /> Dokumen Persyaratan
             </h3>
             {loading ? (
               <div className="space-y-2 animate-pulse">
                 <div className="h-12 bg-surface-100 rounded-xl w-full" />
                 <div className="h-12 bg-surface-100 rounded-xl w-full" />
               </div>
             ) : checklist.length === 0 ? (
               <p className="text-xs text-ink-300 italic">Tidak ada dokumen persyaratan.</p>
             ) : (
               <div className="grid grid-cols-1 gap-2">
                  {checklist.map(item => (
                    <div key={item.id_pinjaman_syarat} className="flex items-center justify-between p-3 rounded-2xl border border-surface-200 bg-white hover:border-ink-200 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center",
                          item.dokumen_path ? "bg-emerald-50 text-emerald-600" : "bg-surface-100 text-ink-200"
                        )}>
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-ink-800">{item.nama_syarat || item.syarat?.nama_syarat}</p>
                          <p className="text-[10px] text-ink-400">{item.dokumen_path ? 'Dokumen terunggah' : 'Belum diunggah'}</p>
                        </div>
                      </div>
                      {item.dokumen_path && (
                        <a 
                          href={`${process.env.NEXT_PUBLIC_API_URL}${item.dokumen_path}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 text-ink-400 hover:text-ink-900 hover:bg-surface-100 rounded-lg transition-all"
                          title="Lihat Dokumen"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  ))}
               </div>
             )}
          </section>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-surface-50 border-t border-surface-200 flex justify-end">
          <button onClick={onClose} className="px-6 py-2 rounded-xl bg-ink-800 text-white text-sm font-bold hover:bg-ink-700 transition-colors">
            Tutup
          </button>
        </div>

      </div>
    </div>
  )
}
