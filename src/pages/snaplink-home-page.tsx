import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MessageCircle,
  Repeat,
  Share,
  Heart,
  User,
  Settings,
  LogOut,
  PlusCircle,
  MoreHorizontal,
  Home,
  Users,
  Clapperboard,
  Radio,
} from "lucide-react";

import { FC } from 'react';

interface PostCardProps {
  avatar: string;
  name: string;
  username: string;
  time: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
}

const PostCard: FC<PostCardProps> = ({
  avatar,
  name,
  username,
  time,
  content,
  image,
  likes,
  comments,
  shares,
}) => (
  <Card className="mb-4">
    <CardHeader>
      <div className="flex items-center space-x-4">
        <Avatar>
          <AvatarImage src={avatar} />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-muted-foreground">
                @{username} · {time}
              </p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Report</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </CardHeader>
    <CardContent>
      <p className="mb-4">{content}</p>
      {image && (
        <img
          src={image}
          alt="Post media"
          className="rounded-lg border aspect-video object-cover"
        />
      )}
      <div className="flex justify-between items-center mt-4 text-muted-foreground">
        <Button variant="ghost" size="sm" className="flex items-center gap-2">
          <Heart className="h-5 w-5" />
          {likes}
        </Button>
        <Button variant="ghost" size="sm" className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5" />
          {comments}
        </Button>
        <Button variant="ghost" size="sm" className="flex items-center gap-2">
          <Repeat className="h-5 w-5" />
          {shares}
        </Button>
        <Button variant="ghost" size="sm" className="flex items-center gap-2">
          <Share className="h-5 w-5" />
        </Button>
      </div>
    </CardContent>
  </Card>
);

const SnapLinkHomePage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/20">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent">
              SnapLink
            </h1>
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Home />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Users />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Clapperboard />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Radio />
              </Button>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost">Reels</Button>
              <Button variant="ghost">Friends</Button>
              <Button variant="ghost">Groups</Button>
            </div>
            <div className="flex items-center space-x-4">
              <Button size="sm" className="rounded-full">
                <PlusCircle className="mr-2 h-4 w-4" />
                Create
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="cursor-pointer">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            {/* Left Sidebar */}
          </div>
          <div className="md:col-span-2">
            <Tabs defaultValue="posts">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="posts">Posts</TabsTrigger>
                <TabsTrigger value="stories">Stories</TabsTrigger>
              </TabsList>
              <TabsContent value="posts">
                <Card>
                  <CardHeader>
                    <CardTitle>Create Post</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start space-x-4">
                      <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <textarea
                          placeholder="What's on your mind?"
                          className="w-full p-2 border rounded-lg bg-transparent"
                        ></textarea>
                        <div className="flex justify-end mt-2">
                          <Button>Post</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <div className="mt-8">
                  <PostCard
                    avatar="https://github.com/shadcn.png"
                    name="Eripo"
                    username="eripo"
                    time="2h"
                    content="Just launched a new feature for SnapLink! Check it out and let me know what you think. #webdev #react"
                    image="https://images.unsplash.com/photo-1522252234503-e356532cafd5"
                    likes={123}
                    comments={45}
                    shares={12}
                  />
                  <PostCard
                    avatar="https://github.com/shadcn.png"
                    name="Eripo"
                    username="eripo"
                    time="1d"
                    content="Excited to be part of this amazing community!"
                    likes={56}
                    comments={12}
                    shares={3}
                  />
                </div>
              </TabsContent>
              <TabsContent value="stories">
                <Card>
                  <CardHeader>
                    <CardTitle>Stories</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Stories feature coming soon!</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="reels">
                <Card>
                  <CardHeader>
                    <CardTitle>Reels</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Reels feature coming soon!</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="friends">
                <Card>
                  <CardHeader>
                    <CardTitle>Friends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Friends feature coming soon!</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="groups">
                <Card>
                  <CardHeader>
                    <CardTitle>Groups</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Groups feature coming soon!</p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
          <div className="md:col-span-1">
            {/* Right Sidebar */}
          </div>
        </div>
      </main>

      <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-t">
        <div className="grid grid-cols-4 h-16">
          <Button variant="ghost" className="rounded-none h-full">
            <Home />
          </Button>
          <Button variant="ghost" className="rounded-none h-full">
            <Users />
          </Button>
          <Button variant="ghost" className="rounded-none h-full">
            <Clapperboard />
          </Button>
          <Button variant="ghost" className="rounded-none h-full">
            <Radio />
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default SnapLinkHomePage;