import { NextResponse } from 'next/server';
import Parser from 'rss-parser';
import { analyzeLegalUpdate } from '@/lib/openrouter';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

export async function POST() {
  try {
    // For demonstration, simulating an RSS fetch from RBI/GST
    // In production, parser.parseURL('https://www.gst.gov.in/rss') would be used
    const sampleItem = {
      title: "RBI mandates strict KYC updation for all private banks",
      contentSnippet: "The Reserve Bank of India has issued a new circular today mandating all private sector banks to refresh KYC details of customers every 2 years. Non-compliance will result in heavy penalties starting next month.",
      pubDate: new Date().toISOString(),
      link: "https://rbi.org.in/"
    };

    const analysis = await analyzeLegalUpdate(sampleItem.title + " " + sampleItem.contentSnippet);

    const docData = {
      title: sampleItem.title,
      content: sampleItem.contentSnippet,
      source: "RBI",
      category: analysis?.category || "Banking",
      summary: analysis?.summary || "KYC updates required.",
      risk_level: analysis?.risk_level || "High",
      timestamp: sampleItem.pubDate
    };

    await addDoc(collection(db, "legal_updates"), docData);
    await addDoc(collection(db, "audit_logs"), {
      event: "Ingested Legal Update: " + docData.title,
      timestamp: new Date().toISOString()
    });

    return NextResponse.json({ success: true, message: "Processed " + docData.title, data: docData });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Failed to ingest" }, { status: 500 });
  }
}
