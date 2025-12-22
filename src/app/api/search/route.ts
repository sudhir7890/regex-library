import { NextRequest, NextResponse } from 'next/server';
import { loadAllPatterns, searchPatterns, parseSearchParams } from '../../../lib/search-utils';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const params = parseSearchParams(searchParams);
    
    // Load all patterns
    const allPatterns = loadAllPatterns();
    
    // Search and filter patterns
    const results = searchPatterns(allPatterns, params);
    
    return NextResponse.json(results);
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}