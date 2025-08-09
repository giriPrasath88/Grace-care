"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function AiAssistant() {
  const [q, setQ] = useState("")
  const [a, setA] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function ask() {
    setLoading(true)
    setError(null)
    setA(null)
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      })
      if (!res.ok) throw new Error("Request failed")
      const data = await res.json()
      setA(data?.answer ?? "No response.")
    } catch (e: any) {
      setError("Sorry, something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Ask the AI helper</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          <Textarea
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g., What’s included in Community Participation supports?"
            rows={3}
          />
          <div className="flex gap-2">
            <Button onClick={ask} disabled={!q || loading} className="bg-emerald-600 hover:bg-emerald-700 text-white">
              {loading ? "Thinking..." : "Ask"}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setQ("")
                setA(null)
                setError(null)
              }}
            >
              Clear
            </Button>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {a && <div className="rounded-md border bg-neutral-50 p-3 text-sm text-neutral-800">{a}</div>}
          <p className="text-xs text-muted-foreground">
            This tool is AI‑generated and may be imperfect. For personal advice, contact our team.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
