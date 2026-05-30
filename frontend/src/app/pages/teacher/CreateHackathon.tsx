import { useState } from "react";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { GlassCard } from "../../components/GlassCard";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";

export function CreateHackathon() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    registration_deadline: "",
    prize: "",
    max_participants: "",
    location: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 🔥 For now just log (later connect API)
    console.log("Hackathon Created:", form);

    alert("Hackathon created successfully! 🚀");

    // reset form
    setForm({
      title: "",
      description: "",
      date: "",
      registration_deadline: "",
      prize: "",
      max_participants: "",
      location: "",
    });
  };

  return (
    <DashboardLayout
      role="teacher"
      userName=""
      userEmail=""
      pageTitle="Create Hackathon"
      pageSubtitle="Organize and publish a new hackathon."
    >
      <GlassCard className="p-8 max-w-3xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Title */}
          <div>
            <label className="block mb-2 text-sm font-medium">Title</label>
            <Input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter hackathon title"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 text-sm font-medium">Description</label>
            <Textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the hackathon..."
              required
            />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm font-medium">Event Date</label>
              <Input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">Registration Deadline</label>
              <Input
                type="date"
                name="registration_deadline"
                value={form.registration_deadline}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Prize + Participants */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm font-medium">Prize</label>
              <Input
                name="prize"
                value={form.prize}
                onChange={handleChange}
                placeholder="e.g. ₹50,000"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">Max Participants</label>
              <Input
                type="number"
                name="max_participants"
                value={form.max_participants}
                onChange={handleChange}
                placeholder="e.g. 200"
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block mb-2 text-sm font-medium">Location</label>
            <Input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Online / City name"
            />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            Create Hackathon 🚀
          </Button>

        </form>
      </GlassCard>
    </DashboardLayout>
  );
}