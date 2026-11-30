import { getAstrologers } from '@/lib/queries';
import { AstrologersClient } from './astrologers-client';

export const dynamic = 'force-dynamic';

export default async function AstrologersPage() {
  const astrologers = await getAstrologers();

  return <AstrologersClient astrologers={astrologers} />;
}
