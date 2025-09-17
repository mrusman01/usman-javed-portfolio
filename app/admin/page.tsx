"use client";

import type React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Plus, Edit, Trash2, ExternalLink, Github, LogOut, Home } from "lucide-react";
import { AuthGuard } from "@/components/auth-guard";
import { useAuth } from "@/contexts/auth-context";
import { type Project, getProjects, addProject, updateProject, deleteProject } from "@/lib/projects";
import ProjectForm from "@/components/projectForm";
import { supabase } from "@/lib/supabase";

function AdminDashboard() {
    const { user, logout } = useAuth();
    const [projects, setProjects] = useState<Project[]>([]);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        image: "",
        technologies: "",
        liveUrl: "",
        githubUrl: "",
        featured: false,
    });

    // useEffect(() => {
    //     setProjects(getProjects());
    // }, []);

    const resetForm = () => {
        setFormData({
            title: "",
            description: "",
            image: "",
            technologies: "",
            liveUrl: "",
            githubUrl: "",
            featured: false,
        });
    };

   const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const projectData = {
    "project-title": formData.title,
    description: formData.description,
    "image-url": formData.image,
    github: formData.githubUrl,
    "live-url": formData.liveUrl,
    featured: formData.featured,
    technologies: formData.technologies
      .split(",")
      .map((tech) => tech.trim())
      .filter(Boolean),
  };

  if (editingProject) {
    // update existing project
    const { error } = await supabase
      .from("project")
      .update(projectData)
      .eq("id", editingProject.id);

    if (error) {
      console.error("Update failed:", error.message);
    }
  } else {
    // insert new project
    console.log("Inserting project:", projectData);
    const { error } = await supabase.from("project").insert([projectData]);

    if (error) {
      console.error("Insert failed:111111", error.message);
    }
  }

  // Refresh project list
  const { data: newProjects } = await supabase.from("project").select("*");
  console.log(newProjects,",,,,,")
  setProjects(newProjects || []);

  // reset
  // resetForm();
  // setEditingProject(null);
  // setIsAddDialogOpen(false);
};

    const handleEdit = (project: Project) => {
        setEditingProject(project);
        setFormData({
            title: project.title,
            description: project.description,
            image: project.image,
            technologies: project.technologies.join(", "),
            liveUrl: project.liveUrl,
            githubUrl: project.githubUrl,
            featured: project.featured,
        });
    };

    const handleDelete = (id: number) => {
        deleteProject(id);
        setProjects(getProjects());
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-md border-b border-gray-200">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Admin Dashboard
                            </h1>
                            <Badge variant="secondary">Welcome, {user?.name}</Badge>
                        </div>
                        <div className="flex items-center gap-4">
                            <Button variant="outline" size="sm" asChild>
                                <Link href="/">
                                    <Home className="mr-2 h-4 w-4" />
                                    View Portfolio
                                </Link>
                            </Button>
                            <Button variant="outline" size="sm" onClick={logout}>
                                <LogOut className="mr-2 h-4 w-4" />
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-8">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card className="bg-white/80 backdrop-blur-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">Total Projects</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{projects.length}</div>
                        </CardContent>
                    </Card>
                    <Card className="bg-white/80 backdrop-blur-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">Featured Projects</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{projects.filter((p) => p.featured).length}</div>
                        </CardContent>
                    </Card>
                    <Card className="bg-white/80 backdrop-blur-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">Technologies Used</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {new Set(projects.flatMap((p) => p.technologies)).size}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Projects Management */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold">Manage Projects</h2>
                    <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                                <Plus className="mr-2 h-4 w-4" />
                                Add Project
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>Add New Project</DialogTitle>
                                <DialogDescription>Fill in the details for your new project.</DialogDescription>
                            </DialogHeader>
                            <ProjectForm
                                formData={formData}
                                setFormData={setFormData}
                                handleSubmit={handleSubmit}
                                resetForm={resetForm}
                                editingProject={editingProject}
                                setEditingProject={setEditingProject}
                                setIsAddDialogOpen={setIsAddDialogOpen}
                            />
                        </DialogContent>
                    </Dialog>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <Card
                            key={project.id}
                            className="bg-white/80 backdrop-blur-sm hover:shadow-lg transition-shadow"
                        >
                            <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden">
                                <img
                                    src={project.image || "/placeholder.svg"}
                                    alt={project.title}
                                    className="w-full h-full object-cover"
                                />
                                {project.featured && (
                                    <Badge className="absolute top-2 left-2 bg-gradient-to-r from-blue-600 to-purple-600">
                                        Featured
                                    </Badge>
                                )}
                            </div>
                            <CardHeader>
                                <CardTitle className="text-lg">{project.title}</CardTitle>
                                <CardDescription className="text-sm line-clamp-2">
                                    {project.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-1 mb-4">
                                    {project.technologies.slice(0, 3).map((tech) => (
                                        <Badge key={tech} variant="outline" className="text-xs">
                                            {tech}
                                        </Badge>
                                    ))}
                                    {project.technologies.length > 3 && (
                                        <Badge variant="outline" className="text-xs">
                                            +{project.technologies.length - 3}
                                        </Badge>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href={project.liveUrl} target="_blank">
                                            <ExternalLink className="h-3 w-3" />
                                        </Link>
                                    </Button>
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href={project.githubUrl} target="_blank">
                                            <Github className="h-3 w-3" />
                                        </Link>
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => handleEdit(project)}>
                                        <Edit className="h-3 w-3" />
                                    </Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="outline" size="sm">
                                                <Trash2 className="h-3 w-3" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Delete Project</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Are you sure you want to delete "{project.title}"? This action
                                                    cannot be undone.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete(project.id)}>
                                                    Delete
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Edit Dialog */}
                <Dialog open={!!editingProject} onOpenChange={(open) => !open && setEditingProject(null)}>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                            <DialogTitle>Edit Project</DialogTitle>
                            <DialogDescription>Update the details for "{editingProject?.title}".</DialogDescription>
                        </DialogHeader>
                        <ProjectForm
                            formData={formData}
                            setFormData={setFormData}
                            handleSubmit={handleSubmit}
                            resetForm={resetForm}
                            editingProject={editingProject}
                            setEditingProject={setEditingProject}
                            setIsAddDialogOpen={setIsAddDialogOpen}
                        />
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
}

export default function AdminPage() {
    return (
        <AuthGuard>
            <AdminDashboard />
        </AuthGuard>
    );
}
