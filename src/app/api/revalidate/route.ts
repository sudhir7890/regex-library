import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    // Revalidate popular patterns and search page
    revalidatePath('/search');
    revalidatePath('/');
    
    return NextResponse.json({ 
      revalidated: true, 
      timestamp: new Date().toISOString(),
      message: 'Popular pages revalidated successfully' 
    });
  } catch (error) {
    console.error('Revalidation failed:', error);
    return NextResponse.json({ 
      revalidated: false, 
      error: 'Revalidation failed' 
    }, { status: 500 });
  }
}