import React from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";

type ProjectFormData = {
    title: string;
    description: string;
    image: string;
    technologies: string;
    liveUrl: string;
    githubUrl: string;
    featured: boolean;
};

type Project = {
    id: string;
} & ProjectFormData;

type ProjectFormProps = {
    formData: ProjectFormData;
    setFormData: React.Dispatch<React.SetStateAction<ProjectFormData>>;
    handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    resetForm: () => void;
    editingProject: any;
    setEditingProject: any;
    setIsAddDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const ProjectForm: React.FC<ProjectFormProps> = ({
    formData,
    setFormData,
    handleSubmit,
    resetForm,
    editingProject,
    setEditingProject,
    setIsAddDialogOpen,
}) => {
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="title">Project Title</Label>
                <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="image">Image URL</Label>
                <Input
                    id="image"
                    type="url"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="/placeholder.svg or https://example.com/image.jpg"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="technologies">Technologies (comma-separated)</Label>
                <Input
                    id="technologies"
                    value={formData.technologies}
                    onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                    placeholder="React, Node.js, MongoDB"
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="liveUrl">Live URL</Label>
                <Input
                    id="liveUrl"
                    type="url"
                    value={formData.liveUrl}
                    onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="githubUrl">GitHub URL</Label>
                <Input
                    id="githubUrl"
                    type="url"
                    value={formData.githubUrl}
                    onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                    required
                />
            </div>

            <div className="flex items-center space-x-2">
                <Switch
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={(checked) => setFormData({ ...formData, featured: checked })}
                />
                <Label htmlFor="featured">Featured Project</Label>
            </div>

            <div className="flex gap-2 pt-4">
                <Button
                    type="submit"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                    {editingProject ? "Update Project" : "Add Project"}
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                        resetForm();
                        setEditingProject(null);
                        setIsAddDialogOpen(false);
                    }}
                >
                    Cancel
                </Button>
            </div>
        </form>
    );
};

export default ProjectForm;
