import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link, useLocation } from "wouter";

export default function Admin() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();

  // Blog Article State
  const [blogTitle, setBlogTitle] = useState("");
  const [blogSlug, setBlogSlug] = useState("");
  const [blogExcerpt, setBlogExcerpt] = useState("");
  const [blogContent, setBlogContent] = useState("");
  const [blogCategory, setBlogCategory] = useState("guides");

  // Testimonial State
  const [testName, setTestName] = useState("");
  const [testVehicle, setTestVehicle] = useState("");
  const [testEngine, setTestEngine] = useState("");
  const [testQuote, setTestQuote] = useState("");
  const [testRating, setTestRating] = useState(5);

  // Sample Guide State
  const [guideTitle, setGuideTitle] = useState("");
  const [guideRecipient, setGuideRecipient] = useState("");
  const [guideDonor, setGuideDonor] = useState("");
  const [guideExcerpt, setGuideExcerpt] = useState("");

  const createBlogMutation = trpc.admin.createBlogArticle.useMutation({
    onSuccess: () => {
      toast.success("Blog article created successfully!");
      setBlogTitle("");
      setBlogSlug("");
      setBlogExcerpt("");
      setBlogContent("");
    },
    onError: (error) => {
      toast.error(`Failed to create article: ${error.message}`);
    },
  });

  const createTestimonialMutation = trpc.admin.createTestimonial.useMutation({
    onSuccess: () => {
      toast.success("Testimonial added successfully!");
      setTestName("");
      setTestVehicle("");
      setTestEngine("");
      setTestQuote("");
      setTestRating(5);
    },
    onError: (error) => {
      toast.error(`Failed to add testimonial: ${error.message}`);
    },
  });

  const createSampleGuideMutation = trpc.admin.createSampleGuide.useMutation({
    onSuccess: () => {
      toast.success("Sample guide created successfully!");
      setGuideTitle("");
      setGuideRecipient("");
      setGuideDonor("");
      setGuideExcerpt("");
    },
    onError: (error) => {
      toast.error(`Failed to create sample guide: ${error.message}`);
    },
  });

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a" }}>
        <div style={{ color: "#fff" }}>Loading...</div>
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a" }}>
        <Card style={{ maxWidth: "400px", background: "#1a1a1a", border: "1px solid #333" }}>
          <CardHeader>
            <CardTitle style={{ color: "#fff" }}>Access Denied</CardTitle>
            <CardDescription style={{ color: "#999" }}>You must be an admin to access this page.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setLocation("/")} style={{ background: "linear-gradient(135deg, #ff4444 0%, #ff6600 100%)", color: "#fff" }}>
              Return Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleCreateBlog = () => {
    if (!blogTitle || !blogSlug || !blogContent) {
      toast.error("Please fill in all required fields");
      return;
    }
    createBlogMutation.mutate({
      title: blogTitle,
      slug: blogSlug,
      excerpt: blogExcerpt,
      content: blogContent,
      category: blogCategory,
    });
  };

  const handleCreateTestimonial = () => {
    if (!testName || !testVehicle || !testEngine || !testQuote) {
      toast.error("Please fill in all fields");
      return;
    }
    createTestimonialMutation.mutate({
      name: testName,
      vehicle: testVehicle,
      engine: testEngine,
      quote: testQuote,
      rating: testRating,
    });
  };

  const handleCreateSampleGuide = () => {
    if (!guideTitle || !guideRecipient || !guideDonor) {
      toast.error("Please fill in all required fields");
      return;
    }
    createSampleGuideMutation.mutate({
      title: guideTitle,
      recipientVehicle: guideRecipient,
      donorVehicle: guideDonor,
      excerpt: guideExcerpt,
    });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a" }}>
      {/* Header */}
      <header style={{ 
        position: "sticky", 
        top: 0, 
        zIndex: 50, 
        background: "rgba(10, 10, 10, 0.8)", 
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid #333"
      }}>
        <div style={{ borderTop: "3px solid", borderImage: "linear-gradient(90deg, #ff4444 0%, #ff6600 50%, #ff4444 100%) 1" }} />
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "1rem 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/">
            <a style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
              <div style={{ 
                width: "40px", 
                height: "40px", 
                background: "linear-gradient(135deg, #ff4444 0%, #ff6600 100%)", 
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.5rem"
              }}>
                🔧
              </div>
              <span style={{ fontSize: "1.5rem", fontWeight: 700, background: "linear-gradient(135deg, #ff4444 0%, #ff6600 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                LS SWAP <span style={{ color: "#fff" }}>PRO</span>
              </span>
            </a>
          </Link>
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            <span style={{ color: "#ff4444", fontSize: "0.875rem", fontWeight: 600 }}>ADMIN PANEL</span>
            <Link href="/dashboard"><a style={{ color: "#fff", textDecoration: "none" }}>DASHBOARD</a></Link>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: 700, color: "#fff", marginBottom: "0.5rem" }}>
          Content Management
        </h1>
        <p style={{ color: "#999", marginBottom: "2rem" }}>
          Manage blog articles, testimonials, and sample guides
        </p>

        <Tabs defaultValue="blog" style={{ width: "100%" }}>
          <TabsList style={{ background: "#1a1a1a", border: "1px solid #333", marginBottom: "2rem" }}>
            <TabsTrigger value="blog">Blog Articles</TabsTrigger>
            <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
            <TabsTrigger value="guides">Sample Guides</TabsTrigger>
          </TabsList>

          <TabsContent value="blog">
            <Card style={{ background: "#1a1a1a", border: "1px solid #333" }}>
              <CardHeader>
                <CardTitle style={{ color: "#fff" }}>Create Blog Article</CardTitle>
                <CardDescription style={{ color: "#999" }}>Add a new article to the blog</CardDescription>
              </CardHeader>
              <CardContent style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Title</label>
                  <Input
                    value={blogTitle}
                    onChange={(e) => setBlogTitle(e.target.value)}
                    placeholder="Article title"
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Slug (URL)</label>
                  <Input
                    value={blogSlug}
                    onChange={(e) => setBlogSlug(e.target.value)}
                    placeholder="article-url-slug"
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Category</label>
                  <select
                    value={blogCategory}
                    onChange={(e) => setBlogCategory(e.target.value)}
                    style={{ width: "100%", padding: "0.5rem", background: "#0a0a0a", border: "1px solid #333", color: "#fff", borderRadius: "6px" }}
                  >
                    <option value="guides">Guides</option>
                    <option value="tech">Tech</option>
                    <option value="builds">Builds</option>
                    <option value="news">News</option>
                  </select>
                </div>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Excerpt</label>
                  <Textarea
                    value={blogExcerpt}
                    onChange={(e) => setBlogExcerpt(e.target.value)}
                    placeholder="Short description for preview"
                    rows={2}
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Content (Markdown)</label>
                  <Textarea
                    value={blogContent}
                    onChange={(e) => setBlogContent(e.target.value)}
                    placeholder="Article content in markdown format"
                    rows={10}
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff", fontFamily: "monospace" }}
                  />
                </div>
                <Button
                  onClick={handleCreateBlog}
                  disabled={createBlogMutation.isPending}
                  style={{ background: "linear-gradient(135deg, #ff4444 0%, #ff6600 100%)", color: "#fff" }}
                >
                  {createBlogMutation.isPending ? "Creating..." : "Create Article"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="testimonials">
            <Card style={{ background: "#1a1a1a", border: "1px solid #333" }}>
              <CardHeader>
                <CardTitle style={{ color: "#fff" }}>Add Testimonial</CardTitle>
                <CardDescription style={{ color: "#999" }}>Add a customer success story</CardDescription>
              </CardHeader>
              <CardContent style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Customer Name</label>
                  <Input
                    value={testName}
                    onChange={(e) => setTestName(e.target.value)}
                    placeholder="John Doe"
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Vehicle</label>
                  <Input
                    value={testVehicle}
                    onChange={(e) => setTestVehicle(e.target.value)}
                    placeholder="1995 Mazda RX-7"
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Engine</label>
                  <Input
                    value={testEngine}
                    onChange={(e) => setTestEngine(e.target.value)}
                    placeholder="LS3 6.2L"
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Rating (1-5)</label>
                  <Input
                    type="number"
                    min="1"
                    max="5"
                    value={testRating}
                    onChange={(e) => setTestRating(parseInt(e.target.value))}
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Quote</label>
                  <Textarea
                    value={testQuote}
                    onChange={(e) => setTestQuote(e.target.value)}
                    placeholder="Customer testimonial..."
                    rows={4}
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <Button
                  onClick={handleCreateTestimonial}
                  disabled={createTestimonialMutation.isPending}
                  style={{ background: "linear-gradient(135deg, #ff4444 0%, #ff6600 100%)", color: "#fff" }}
                >
                  {createTestimonialMutation.isPending ? "Adding..." : "Add Testimonial"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="guides">
            <Card style={{ background: "#1a1a1a", border: "1px solid #333" }}>
              <CardHeader>
                <CardTitle style={{ color: "#fff" }}>Create Sample Guide</CardTitle>
                <CardDescription style={{ color: "#999" }}>Add a preview guide for non-subscribers</CardDescription>
              </CardHeader>
              <CardContent style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Guide Title</label>
                  <Input
                    value={guideTitle}
                    onChange={(e) => setGuideTitle(e.target.value)}
                    placeholder="LS3 into S10 Complete Guide"
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Recipient Vehicle</label>
                  <Input
                    value={guideRecipient}
                    onChange={(e) => setGuideRecipient(e.target.value)}
                    placeholder="1998 Chevrolet S10"
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Donor Vehicle/Engine</label>
                  <Input
                    value={guideDonor}
                    onChange={(e) => setGuideDonor(e.target.value)}
                    placeholder="2010 Camaro SS (LS3)"
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <div>
                  <label style={{ color: "#fff", fontSize: "0.875rem", marginBottom: "0.5rem", display: "block" }}>Excerpt</label>
                  <Textarea
                    value={guideExcerpt}
                    onChange={(e) => setGuideExcerpt(e.target.value)}
                    placeholder="Brief description of the swap..."
                    rows={3}
                    style={{ background: "#0a0a0a", border: "1px solid #333", color: "#fff" }}
                  />
                </div>
                <Button
                  onClick={handleCreateSampleGuide}
                  disabled={createSampleGuideMutation.isPending}
                  style={{ background: "linear-gradient(135deg, #ff4444 0%, #ff6600 100%)", color: "#fff" }}
                >
                  {createSampleGuideMutation.isPending ? "Creating..." : "Create Sample Guide"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
