import Invitation from '@/components/invitation/invitation'
import type { Guest, Wish } from '@/lib/invitation'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function firstValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? ''
  return value ?? ''
}

type ResolvedGuest = {
  nama_tamu: string
  jabatan_keterangan: string
  slug: string
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams
  const slug = firstValue(params.slug).trim()
  const name = (firstValue(params.name) || firstValue(params.to)).replace(/\+/g, ' ').trim()

  const supabase = await createClient()

  let guest: Guest = { nama: 'Tamu Undangan', jabatan: '', slug: null, matched: false }

  if (slug || name) {
    const { data } = await supabase.rpc('resolve_guest', {
      p_slug: slug || null,
      p_name: name || null,
    })
    const match = (data as ResolvedGuest[] | null)?.[0]
    if (match) {
      guest = {
        nama: match.nama_tamu,
        jabatan: match.jabatan_keterangan,
        slug: match.slug,
        matched: true,
      }
    } else if (name) {
      guest = { nama: name, jabatan: '', slug: null, matched: true }
    }
  }

  const { data: wishRows } = await supabase
    .from('wishes')
    .select('id, nama, status, jumlah_tamu, pesan, created_at')
    .order('created_at', { ascending: false })

  return <Invitation guest={guest} initialWishes={(wishRows ?? []) as Wish[]} />
}
