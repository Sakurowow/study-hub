library(igraph)
g <- graph.formula(1-2,1-3,2-3,2-4,3-5,4-5,4-6,4-7,5-6,6-7)
plot(g)
print(V(g))
print(E(g))
# old: str(g)
print_all(g)

print(get.adjacency(g))
str(get.adjacency(g))
a = 5
a
V(g)

library(sand)
set.seed(3)
l = layout.kamada.kawai(fblog)
party.nums.f <- as.factor(V(fblog)$PolParty)
party.nums <- as.numeric(party.nums.f)
plot(fblog, layout=l, vertex.label=NA, vertex.color=party.nums+1, vertex.size=4)

g_names <- graph( c("Martin", "Corinna", "Sergei", "Larry", "Malte", "Malte", "Raphael", "Sebastian", "Jasmin"), isolates=c("Natalie", "Lena", "Isa", "Sam"))
plot(g_names, edge.arrow.size=.8, 
     vertex.color="orange", 
     vertex.size=12, 
     vertex.frame.color="black", 
     vertex.label.color="blue", 
     vertex.label.cex=1.0, 
     vertex.label.dist=1, 
     edge.curved=0.5)
print(get.adjacency(g_names))