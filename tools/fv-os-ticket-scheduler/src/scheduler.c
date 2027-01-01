/* Original educational implementation: deterministic selection only, no device I/O. */
#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>
#include <stdbool.h>
typedef struct JobNode {
    const char *name;
    uint64_t weight;
    const struct JobNode *next;
} JobNode;
static const JobNode *choose(const JobNode *head, uint64_t draw) {
    uint64_t sum=0;
    for(const JobNode *p=head;p;p=p->next) {
        if(UINT64_MAX-sum<p->weight)return NULL;
        sum+=p->weight;
    }
    if(draw>=sum)return NULL;
    uint64_t end=0;
    for(const JobNode *p=head;p;p=p->next) {
        end+=p->weight;
        printf("%s: cumulative=%" PRIu64 "\n",p->name,end);
        if(draw<end)return p;
    }
    return NULL;
}
int main(void) {
    const JobNode c={"C",250,NULL}, b={"B",50,&c}, a={"A",100,&b};
    const JobNode *selected=choose(&a,300);
    if(!selected)return 1;
    printf("Selected %s (simulation only)\n",selected->name);
    return selected->name[0]=='C'?0:2;
}
